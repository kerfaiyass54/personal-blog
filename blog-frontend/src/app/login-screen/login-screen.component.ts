import { ChangeDetectionStrategy } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginServiceService } from '../shared/services/login-service.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login-screen',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login-screen.component.html',
  styleUrl: './login-screen.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginScreenComponent implements OnInit {

  loginForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private loginService: LoginServiceService,
    private router: Router,
    private toastrService: ToastrService,
  ) {
    this.loginForm = this.fb.group({
      email:    new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required]),
    });
  }

  ngOnInit(): void {}

  get email()    { return this.loginForm.get('email');    }
  get password() { return this.loginForm.get('password'); }

  signIn(): void {
    this.submitted = true;

    if (this.loginForm.invalid) return;

    const user = {
      email:    this.loginForm.value.email,
      password: this.loginForm.value.password,
    };

    this.loginService.login(user).subscribe({
      next: (res) => {
        // Save token
        this.loginService.setToken(res.token);

        // Persist session data
        sessionStorage.setItem('role',     res.role);
        sessionStorage.setItem('email',    user.email);

        this.toastrService.success('WELCOME', 'Login passed');

        // Navigate by role
        if (res.role === 'WRITER') {
          this.router.navigate(['/writer'], { replaceUrl: true });
        } else if (res.role === 'READER') {
          this.router.navigate(['/reader'], { replaceUrl: true });
        } else {
          this.router.navigate(['/'], { replaceUrl: true });
        }
      },
      error: () => {
        this.toastrService.error('Invalid email or password', 'Login failed');
      },
    });
  }

}
