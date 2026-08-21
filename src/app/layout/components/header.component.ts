import { Component, output, signal, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { AppTranslateService } from '../../core/services/translate.service';
import { NavigationService, NAV_LINKS } from '../../core/navigation/navigation.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslatePipe],
  template: `
    <header [class]="headerClasses()">
      <div class="container mx-auto px-4 h-full">
        <div class="flex items-center justify-between h-full">
          <a routerLink="/home" [class]="logoClasses()"><span>SIGAT</span></a>
          <nav class="hidden md:flex items-center gap-1">
            @for (link of navLinks; track link.path) {
              @if (link.isCta) {
                <a [routerLink]="link.path" routerLinkActive="ring-2 ring-current"
                  class="px-4 py-2 rounded-lg text-white font-bold transition-colors text-sm bg-amber-500 hover:bg-amber-600">
                  {{ link.label | translate }}
                </a>
              } @else {
                <a [routerLink]="link.path" routerLinkActive="text-blue-300"
                  class="px-3 py-2 rounded-md text-sm font-medium transition-colors text-white hover:text-blue-200">
                  {{ link.label | translate }}
                </a>
              }
            }
          </nav>
          <div class="hidden md:flex items-center gap-1">
            @for (lang of languages; track lang.code) {
              <button (click)="switchLanguage(lang.code)" [class]="langBtnClasses(lang.code)"
                [attr.aria-label]="'Switch to ' + lang.label"
              >{{ lang.label }}</button>
            }
          </div>
          <button [class]="mobileBtnClasses()"
            (click)="toggleMobileMenu()" aria-label="Toggle menu">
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
  readonly isScrolled = signal(false);
  readonly navLinks = NAV_LINKS;
  readonly languages = NavigationService.prototype.languages;
  currentLang: string;

  constructor(
    private navigationService: NavigationService,
    private translateService: AppTranslateService
  ) {
    this.currentLang = this.translateService.getCurrentLang();
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const scrolled = window.scrollY > 24;
    this.isScrolled.set(scrolled);
  }

  switchLanguage(lang: 'fr' | 'en' | 'ar'): void {
    this.translateService.switchLanguage(lang);
    this.currentLang = lang;
  }

  toggleMobileMenu(): void {
    this.mobileMenuToggled.emit();
  }

  headerClasses(): string {
    return this.isScrolled()
      ? 'fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-white/85 text-blue-900 backdrop-blur-md header-glass h-20'
      : 'fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-transparent text-white h-16';
  }

  logoClasses(): string {
    return this.isScrolled()
      ? 'text-xl font-bold tracking-tight transition-colors duration-300 text-blue-900'
      : 'text-xl font-bold tracking-tight transition-colors duration-300 text-white';
  }

  langBtnClasses(langCode: string): string {
    const active = this.currentLang === langCode;
    const scrolled = this.isScrolled();
    const base = 'px-3 py-1.5 rounded text-xs font-semibold transition-colors';
    if (active) {
      return `${base} bg-amber-500 text-white`;
    }
    if (scrolled) {
      return `${base} bg-blue-900 text-blue-900 hover:bg-blue-800`;
    }
    return `${base} bg-white/20 text-white hover:bg-white/30`;
  }

  mobileBtnClasses(): string {
    return this.isScrolled()
      ? 'md:hidden p-2 rounded-lg transition-colors text-blue-900 hover:bg-blue-100'
      : 'md:hidden p-2 rounded-lg transition-colors text-white hover:bg-white/10';
  }
}
