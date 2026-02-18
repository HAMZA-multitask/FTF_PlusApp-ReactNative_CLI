import React, {useEffect, useState} from 'react';
import {Provider} from 'react-redux';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import Route from './src/navigation/route';
import {configuredStore} from './src/store';
import Splash from './src/screens/auth/splash/Splash';
import {isAndroid} from './src/utils/platformUtils/platformCheck';
import {useTheme} from './src/shared/theme';

export default function App() {
  const [isSplash, setIsSplash] = useState(true);
  const Colors = useTheme();

  useEffect(() => {
    setTimeout(() => {
      setIsSplash(false);
    }, 1000);
  }, []);

  return (
    <Provider store={configuredStore}>
      <SafeAreaProvider>
        {isAndroid && (
          <StatusBar
            translucent={true}
            backgroundColor="transparent"
            barStyle={
              Colors.scheme === 'dark' ? 'light-content' : 'dark-content'
            }
          />
        )}
        {isSplash ? <Splash /> : <Route />}
      </SafeAreaProvider>
    </Provider>
  );
}
