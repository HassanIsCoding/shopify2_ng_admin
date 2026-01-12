import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { API_Return, vm_NavItem } from './Menu/Child_Menu_Recursive/Menu_interface';
import { LoginService } from '../services/LoginService';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush, //NG0100: ExpressionChangedAfterItHasBeenCheckedError: Expression has changed after it was checked
})
export class AppComponent implements OnInit{
  title = 'shopify2_ng_admin';


   constructor (private _LoginService : LoginService , private ref: ChangeDetectorRef)
   {
      console.log('AppComponent constructor');
      this.fetchMenu();
   }

   ngOnInit(){
    console.log('AppComponent constructor');
    //this.renderWidgetInsideWidgetContainer();
   }

  fetchMenu()
  {
    this._LoginService._1002_103_Fetch_menu("empty Params")
    .subscribe(
      (result )  => {
        if(result ){ 
            console.log("result :"+JSON.stringify(result));
            console.log("result.value :"+JSON.stringify(result.value));
            console.log("result.value.Data :"+JSON.stringify(result.value.data));
            console.log("result.value.Data 2 :"+JSON.stringify(result.value.data));

            if(result.value.data)
            {

              result.value.data.forEach(element => {
                this.navItems.push(element);
              });
              this.ref.detectChanges();

                console.log("result.value.Data :"+JSON.stringify(result.value.data));
            }
            else{
                console.log("Dynamic Menu Data is Undefined :"+JSON.stringify(result.value.data));
              }

          }
      },
      errror=>{
        console.log("Dynamic Menu Error :"+JSON.stringify(errror));

      }

    )
  }
  navItems: vm_NavItem[] //= [];
   = [
    {
      displayName: 'AngularMix-1',
      iconName: 'close',
      children: [
        
      ]
    },
    {
      displayName: 'AngularMix-2',
      iconName: 'close',
      children: [
        {
          displayName: 'Speakers',
          iconName: 'group',
          children: [
            {
              displayName: 'Michael Prentice',
              iconName: 'person',
              route: 'michael-prentice',
              children: [
                {
                  displayName: 'Delight your Organization',
                  iconName: 'star_rate',
                  route: 'material-design'
                }
              ]
            },
            {
              displayName: 'Stephen Fluin',
              iconName: 'person',
              route: 'stephen-fluin',
              children: [
                {
                  displayName: 'What\'s up with the Web?',
                  iconName: 'star_rate',
                  route: 'what-up-web'
                }
              ]
            },
            {
              displayName: 'Mike Brocchi',
              iconName: 'person',
              route: 'mike-brocchi',
              children: [
                {
                  displayName: 'My ally, the CLI',
                  iconName: 'star_rate',
                  route: 'my-ally-cli'
                },
                {
                  displayName: 'Become an Angular Tailor',
                  iconName: 'star_rate',
                  route: 'become-angular-tailer'
                }
              ]
            }
          ]
        },
        {
          displayName: 'Sessions',
          iconName: 'speaker_notes',
          children: [
            {
              displayName: 'Delight your Organization',
              iconName: 'star_rate',
              route: 'material-design'
            },
            {
              displayName: 'What\'s up with the Web?',
              iconName: 'star_rate',
              route: 'what-up-web'
            },
            {
              displayName: 'My ally, the CLI',
              iconName: 'star_rate',
              route: 'my-ally-cli'
            },
            {
              displayName: 'Become an Angular Tailor',
              iconName: 'star_rate',
              route: 'become-angular-tailer'
            }
          ]
        },
        {
          displayName: 'Feedback',
          iconName: 'feedback',
          route: 'feedback'
        }
      ]
    }
  ];
  
}
