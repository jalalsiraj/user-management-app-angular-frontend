import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FlexLayoutModule } from 'ngx-flexible-layout';
import { UserService } from '../../services/user-service';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard',
  imports: [
    FlexLayoutModule,
    MatToolbarModule,
    MatSidenavModule,
    MatButtonModule,
    MatCardModule,
    CommonModule,
    MatPaginator,
    MatPaginatorModule,
    MatTableModule,
    // MatIcon
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Dashboard {

  userId!: string | null;

  subscriptionObj: Subscription = new Subscription();

  role!: string | null;

  userDetails: any;

  usersList!: any[];

  isLoader: boolean = false;

  displayedColumns: string[] = ['firstName', 'lastName', 'email', 'dob'];

  dataSource = new MatTableDataSource<any>(this.usersList);

  @ViewChild(MatPaginator) paginator: MatPaginator | undefined;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  constructor(private userService: UserService, private router: Router, private route: ActivatedRoute, private cdr: ChangeDetectorRef) {

  }


  ngOnInit() {
    this.userId = this.route.snapshot.paramMap.get('id');
    this.role = this.route.snapshot.queryParamMap.get('role');
    this.getDashBoardDetails(this.userId);
  }

  getDashBoardDetails(userId: string | null) {
    if (userId) {
      this.isLoader = true;
      if (this.role == 'admin') {
        this.subscriptionObj.add(this.userService.loadAdminDashboard(userId).subscribe({
          next: (res: any) => {
            if (res) {
              this.userDetails = res.data?.adminDetails;
              this.usersList = res.data?.usersList;
              this.isLoader = false;
              this.cdr.detectChanges();
            }
          },
          error: () => {
            this.isLoader = false;
            this.cdr.detectChanges();

          }
        }));
      } else if (this.role == 'user') {
        this.subscriptionObj.add(this.userService.loadUserDetails(userId).subscribe({
          next: (res: any) => {
            if (res) {
              this.userDetails = res.data.userDetails;
              this.isLoader = false;
              this.cdr.detectChanges();
            }
          },
          error: () => {
            this.isLoader = false;
            this.cdr.detectChanges();
          }
        }));
      }
      this.cdr.detectChanges();
    }
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/home'], { replaceUrl: true });
  }

  // onDelete(element: any) {
  //   console.log("deleted")
  // }

}
