import React, {useEffect, useState} from 'react';
import NfcManager from 'react-native-nfc-manager';
import NotSupportNfc from './NotSupportNfc';
import SupportNfc from './SupportNfc';

function CheckSupportNfc() {
  const [hasNfc, setHasNfc] = useState(null);
  useEffect(() => {
    const checkNfc = async () => {
      const deviceIsSupported = await NfcManager.isSupported();
      setHasNfc(deviceIsSupported);
      if (deviceIsSupported) {
        await NfcManager.start();
      }
    };
    checkNfc();
  }, []);
  if (hasNfc === null) {
    return null;
  } else if (!hasNfc) {
    return <NotSupportNfc />;
  }
  return <SupportNfc />;
}

export default CheckSupportNfc;
