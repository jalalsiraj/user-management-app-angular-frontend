import { ChangeDetectionStrategy, ChangeDetectorRef, Component, SimpleChanges } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatDatepickerModule, MatDatepickerToggle } from '@angular/material/datepicker';
import { MatIcon } from '@angular/material/icon';
import { MatOption } from '@angular/material/autocomplete';
import { CommonModule } from '@angular/common';
import { PasswordValidator } from '../../../services/password-validator';
import { MatSelectModule } from '@angular/material/select';
import { MatInput } from '@angular/material/input';
import { FlexLayoutModule } from 'ngx-flexible-layout';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserService } from '../../../services/user-service';
import { Subscription } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltip } from '@angular/material/tooltip';


@Component({
  selector: 'app-register',
  imports: [
    // MatSnackBar
    MatError,
    ReactiveFormsModule,
    MatLabel,
    MatFormField,
    MatDatepickerModule,
    MatDatepickerToggle,
    MatIcon,
    MatOption,
    CommonModule,
    MatSelectModule,
    MatInput,
    FlexLayoutModule,
    MatButtonModule,
    RouterLink,
    MatProgressSpinnerModule,
    MatTooltip
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Register {

  genderArray: any[] = [
    { name: 'Male', value: 'male' },
    { name: 'Female', value: 'femmale' },
    { name: 'Others', value: 'others' }
  ];

  todayDate: Date = new Date();

  registrationForm!: FormGroup;

  passShow: boolean = false;

  confirmPassShow: boolean = false;

  role?: string | null;

  subscriptionObj: Subscription = new Subscription();

  loader: boolean = false;

  constructor(
    private passwordValidator: PasswordValidator,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }


  ngOnInit(): void {
    this.registrationForm = new FormGroup({
      firstName: new FormControl(null, [Validators.pattern('^[a-zA-Z ]*$'), Validators.required]),
      lastName: new FormControl(null, [Validators.pattern('^[a-zA-Z ]*$'), Validators.required]),
      gender: new FormControl(null, Validators.required),
      dateOfBirth: new FormControl(null, Validators.required),
      email: new FormControl(null, [Validators.required, Validators.email]),
      alternateEmail: new FormControl(null, Validators.email),
      password: new FormControl(null, [Validators.required, Validators.minLength(6)]),
      confirmPassword: new FormControl(null, [Validators.required]),
      role: new FormControl(null)
    }, {
      validators: this.passwordValidator.passwordMatchValidator()
    });

    this.role = this.route.snapshot.queryParamMap.get('role');
    if (this.role) {
      this.registrationForm.get('role')?.setValue(this.role);
    }
  }

  registerSubmit(): void {
    if (this.registrationForm.valid) {
      const userData = this.registrationForm.value;
      this.loader = true;
      this.subscriptionObj.add(this.userService.registerUser(userData).subscribe({
        next: (res: any) => {
          this.loader = false;
          this.snackBar.open('User registered Successfully', 'Ok', { duration: 3000 });
          this.router.navigate(['/auth/login'], { queryParams: { role: this.role } })
        },
        error: (err) => {
          this.loader = false;
          // console.log(err)
          if (err.error.err.code == 11000) {
            this.snackBar.open('Email Already Exists !. Try again with another email', 'Ok', { duration: 3000 });
          } else {
            this.snackBar.open('Error while Signup ! Please try again later', 'Ok', { duration: 3000 });
          }
          this.cdr.detectChanges();
        }
      }))
    }
  }

  showPassword(event: Event): void {
    event.stopPropagation();
    if (this.passShow) {
      this.passShow = false
    }
    else this.passShow = true
  }

  showConfirmPassword(event: Event) {
    event.stopPropagation();
    if (this.confirmPassShow) {
      this.confirmPassShow = false
    }
    else this.confirmPassShow = true
  }

  navigateToHome() {
    this.router.navigate(['/home'])
  }

  ngOnDestroy() {
    this.subscriptionObj.unsubscribe();
  }
}
