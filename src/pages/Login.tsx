import {
  IonAlert,
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
  IonPage,
  IonToast,
  useIonRouter
} from '@ionic/react';

import { logoGoogle } from 'ionicons/icons';
import { useState } from 'react';
import { supabase } from '../utils/supabaseClient';

const Login: React.FC = () => {
  const navigation = useIonRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const doLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      setAlertMessage(error.message);
      setShowAlert(true);
      return;
    }

    setShowToast(true);

    setTimeout(() => {
      navigation.push('/it35-c/app', 'forward', 'replace');
    }, 300);
  };

  const signInViaGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/it35-c/app`
      }
    });

    if (error) {
      setAlertMessage(error.message);
      setShowAlert(true);
    }
  };

  return (
    <IonPage>
  <IonContent className="ion-padding" fullscreen>

    <div>
      <h2>Login</h2>

      <IonInput
        placeholder="Email"
        type="email"
        value={email}
        onIonChange={(e) => setEmail(e.detail.value!)}
        fill="outline"
        style={{ marginBottom: '10px' }}
      />

      <IonInput
        placeholder="Password"
        type="password"
        value={password}
        onIonChange={(e) => setPassword(e.detail.value!)}
        fill="outline"
      />

      <IonButton
        onClick={doLogin}
        expand="block"
        style={{ marginTop: '15px' }}
      >
        Login
      </IonButton>

      <IonButton
        routerLink="/it35-c/register"
        expand="block"
        fill="clear"
      >
        Register
      </IonButton>

      <IonButton
        onClick={signInViaGoogle}
        expand="block"
        fill="outline"
        shape="round"
      >
        <IonIcon icon={logoGoogle} slot="start" />
        Continue with Google
      </IonButton>
    </div>

    <IonAlert
      isOpen={showAlert}
      onDidDismiss={() => setShowAlert(false)}
      header="Error"
      message={alertMessage}
      buttons={['OK']}
    />

    <IonToast
      isOpen={showToast}
      onDidDismiss={() => setShowToast(false)}
      message="Login successful! Redirecting..."
      duration={1500}
      position="top"
    />
  </IonContent>
</IonPage>
  );
};

export default Login;