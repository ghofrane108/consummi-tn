// Page de connexion — formulaire réactif avec animations
import {
  Component, inject, signal, OnInit
} from '@angular/core';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../shared/components/toast/toast.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  animations: [
    trigger('pageEntree', [
      transition(':enter', [
        query('.login__anim-item', [
          style({ opacity: 0, transform: 'translateY(30px)' }),
          stagger(80, [
            animate('500ms cubic-bezier(0.4, 0, 0.2, 1)',
              style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class LoginComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  // État du formulaire
  readonly chargement = signal(false);
  readonly motDePasseVisible = signal(false);

  // Formulaire réactif
  readonly form = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  ngOnInit(): void {
    // Redirection si déjà connecté
    if (this.auth.estAuthentifie()) {
      this.router.navigate(['/accueil']);
    }
  }

  /** Bascule visibilité du mot de passe */
  toggleMdp(): void {
    this.motDePasseVisible.update(v => !v);
  }

  /** Soumission du formulaire */
  soumettre(): void {
    if (this.form.invalid || this.chargement()) return;

    this.chargement.set(true);
    const { email, password } = this.form.value;

    this.auth.connecter({ email: email!, password: password! }).subscribe({
      next: (resp) => {
        this.chargement.set(false);
        if (resp.accesAutorise) {
          this.toast.succes('Connexion réussie. Bienvenue !');
          const destination = resp.role === 'ADMIN' ? '/admin' : '/accueil';
          this.router.navigate([destination]);
        } else {
          this.toast.erreur('Accès refusé. Vérifiez vos identifiants.');
        }
      },
      error: () => {
        this.chargement.set(false);
        this.toast.erreur('Erreur de connexion. Réessayez.');
      }
    });
  }

  // Accesseurs erreurs pour le template
  get emailErreur(): string | null {
    const ctrl = this.form.get('email');
    if (ctrl?.errors && ctrl.touched) {
      if (ctrl.errors['required']) return 'L\'email est obligatoire';
      if (ctrl.errors['email']) return 'Format email invalide';
    }
    return null;
  }

  get mdpErreur(): string | null {
    const ctrl = this.form.get('password');
    if (ctrl?.errors && ctrl.touched) {
      if (ctrl.errors['required']) return 'Le mot de passe est obligatoire';
      if (ctrl.errors['minlength']) return 'Minimum 4 caractères';
    }
    return null;
  }
}
