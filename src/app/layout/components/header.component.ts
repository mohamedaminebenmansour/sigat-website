import { Component, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { AppTranslateService } from '../../core/services/translate.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  template: `
    <header class="bg-blue-900 text-white shadow-lg">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <a routerLink="/home" class="text-xl font-bold tracking-tight">
            <span class="text-white">SIGAT</span>
          </a>

          <!-- Desktop Navigation (hidden on mobile) -->
          <nav class="hidden md:flex items-center gap-6">
            @for (link of navLinks; track link.path) {
              @if (link.path === '/partnerships') {
                <a
                  [routerLink]="link.path"
                  routerLinkActive="ring-2 ring-white"
                  class="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold transition-colors text-sm"
                >
                  {{ 'nav_partner_cta' | translate }}
                </a>
              } @else {
                <a
                  [routerLink]="link.path"
                  routerLinkActive="text-blue-300"
                  class="hover:text-blue-300 transition-colors text-sm font-medium"
                >
                  {{ link.label | translate }}
                </a>
              }
            }
          </nav>

          <!-- Desktop Language Switcher (hidden on mobile) -->
          <div class="hidden md:flex items-center gap-1">
            <button
              (click)="switchLanguage('fr')"
              class="px-3 py-1.5 rounded text-xs font-medium transition-colors"
              [class.bg-blue-700]="currentLang === 'fr'"
              [class.hover:bg-blue-700]="currentLang !== 'fr'"
            >
              FR
            </button>
            <button
              (click)="switchLanguage('en')"
              class="px-3 py-1.5 rounded text-xs font-medium transition-colors"
              [class.bg-blue-700]="currentLang === 'en'"
              [class.hover:bg-blue-700]="currentLang !== 'en'"
            >
              EN
            </button>
            <button
              (click)="switchLanguage('ar')"
              class="px-3 py-1.5 rounded text-xs font-medium transition-colors"
              [class.bg-blue-700]="currentLang === 'ar'"
              [class.hover:bg-blue-700]="currentLang !== 'ar'"
            >
              عر
            </button>
          </div>

          <!-- Mobile Hamburger Button -->
          <button
            class="md:hidden p-2 rounded hover:bg-blue-800 transition-colors"
            (click)="toggleMobileMenu()"
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent {
  readonly mobileMenuToggled = output<void>();

  currentLang: string;

  navLinks = [
    { path: '/home', label: 'nav_home' },
    { path: '/about', label: 'nav_about' },
    { path: '/expertise', label: 'nav_expertise' },
    { path: '/projects', label: 'nav_projects' },
    { path: '/capabilities', label: 'nav_capabilities' },
    { path: '/hse', label: 'nav_hse' },
    { path: '/partnerships', label: 'nav_partnerships' },
    { path: '/contact', label: 'nav_contact' }
  ];

  constructor(
    private translateService: TranslateService,
    private appTranslateService: AppTranslateService
  ) {
    this.currentLang = this.appTranslateService.getCurrentLang();
  }

  switchLanguage(lang: 'fr' | 'en' | 'ar'): void {
    this.appTranslateService.switchLanguage(lang);
    this.currentLang = lang;
  }

  toggleMobileMenu(): void {
    this.mobileMenuToggled.emit();
  }
}
