import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatError, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltip } from '@angular/material/tooltip';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FlexLayoutModule } from 'ngx-flexible-layout';
import { UserService } from '../../../services/user-service';
import { Subscription } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatProgressSpinnerModule, MatTooltip, MatFormField, MatInput, MatError, MatLabel, FlexLayoutModule, CommonModule, MatIcon, MatButtonModule, MatSuffix, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Login {
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) { }

  loginForm!: FormGroup;

  passShow: Boolean = false;

  role!: string | null;

  loader: boolean = false;

  subscriptionObj: Subscription = new Subscription();

  ngOnInit() {
    this.loginForm = new FormGroup(
      {
        email: new FormControl(null, [Validators.email, Validators.required]),
        password: new FormControl(null, Validators.required),
        role: new FormControl(null)
      }
    )
    this.role = this.route.snapshot.queryParamMap.get('role');
    this.loginForm.get('role')?.setValue(this.role);
  }

  showPassword(event: Event) {
    event.stopPropagation();
    if (this.passShow) {
      this.passShow = false
    }
    else this.passShow = true
  }

  login() {
    if (this.loginForm.valid) {
      const loginCredentials = this.loginForm.value;
      this.loader = true;
      this.subscriptionObj.add(this.userService.loginUser(loginCredentials).subscribe({
        next: (res) => {
          // console.log(res);
          const userDetails = res.data;
          localStorage.setItem('token', userDetails.token);
          localStorage.setItem('userId', userDetails.id);
          localStorage.setItem('role', this.role ?? '');
          this.router.navigate(['/dashboard', userDetails.id], { queryParams: { role: this.role }, replaceUrl: true })
          this.loader = false;
        },
        error: (err) => {
          // console.log(err)
          if (err.error.err.code) {
            this.snackBar.open(err.error.err.message, 'Ok', { duration: 4000 })
          }
          this.loader = false;
          this.cdr.detectChanges();
        }
      }));
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  navigateToHome() {
    this.router.navigate(['/home'])
  }
}
