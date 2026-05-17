import {
  IonAlert,
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonMenu,
  IonMenuToggle,
  IonPage,
  IonSplitPane,
  IonTitle,
  IonToast,
  IonToolbar,
  useIonRouter
} from '@ionic/react';

import {
  homeOutline,
  personOutline,
  settingsOutline,
  logOutOutline
} from 'ionicons/icons';

import { useState } from 'react';
import { supabase } from '../utils/supabaseClient';

const Menu: React.FC = () => {

  const navigation = useIonRouter();

  const [showAlert, setShowAlert] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  // MENU ITEMS
  const path = [
    {
      name: 'Home',
      url: '/it35-lab/home',
      icon: homeOutline
    },
    {
      name: 'Profile',
      url: '/it35-lab/profile',
      icon: personOutline
    },
    {
      name: 'Settings',
      url: '/it35-lab/settings',
      icon: settingsOutline
    }
  ];

  const handleLogout = async () => {

    const { error } = await supabase.auth.signOut();

    if (!error) {

      setShowToast(true);

      setTimeout(() => {
        navigation.push('/it35-lab', 'back', 'replace');
      }, 300);

    } else {

      setErrorMessage(error.message);
      setShowAlert(true);

    }
  };

  return (
    <IonPage>

      <IonSplitPane contentId="main">

        {/* SIDE MENU */}
        <IonMenu contentId="main">

          <IonHeader>
            <IonToolbar>
              <IonTitle>Menu</IonTitle>
            </IonToolbar>
          </IonHeader>

          <IonContent>

            {path.map((item, index) => (

              <IonMenuToggle key={index} autoHide={false}>

                <IonItem
                  routerLink={item.url}
                  routerDirection="forward"
                >
                  <IonIcon icon={item.icon} slot="start" />
                  {item.name}
                </IonItem>

              </IonMenuToggle>

            ))}

            {/* LOGOUT BUTTON */}
            <IonButton
              expand="block"
              color="danger"
              onClick={handleLogout}
              style={{ margin: '15px' }}
            >
              <IonIcon icon={logOutOutline} slot="start" />
              Logout
            </IonButton>

          </IonContent>

        </IonMenu>

        {/* MAIN CONTENT */}
        <div id="main">
          <IonPage>
            <IonHeader>
              <IonToolbar>
                <IonTitle>Main Page</IonTitle>
              </IonToolbar>
            </IonHeader>

            <IonContent className="ion-padding">
              Welcome!
            </IonContent>
          </IonPage>
        </div>

      </IonSplitPane>

      {/* ALERT */}
      <IonAlert
        isOpen={showAlert}
        onDidDismiss={() => setShowAlert(false)}
        header="Logout Failed"
        message={errorMessage}
        buttons={['OK']}
      />

      {/* TOAST */}
      <IonToast
        isOpen={showToast}
        onDidDismiss={() => setShowToast(false)}
        message="Logout Successful"
        duration={1500}
        position="top"
        color="primary"
      />

    </IonPage>
  );
};

export default Menu;