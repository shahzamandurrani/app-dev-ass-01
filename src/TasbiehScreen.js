/**
 * TasbiehScreen -- your work goes here.
 *
 * The grader finds this file by its NAME, anywhere under src/, and reads the
 * default export. Keep the name and the .js extension.
 *
 * What you are given is a working example, not the lab: one button that counts
 * how many times it has been pressed. It shows you the whole pattern -- state
 * held with useState, a press handler, and a value on screen that follows the
 * state -- with styling that is deliberately plain.
 *
 * The lab itself is everything the document adds on top: the title, the dhikr
 * phrase, the circular ring, the target badge, the completed-cycles readout,
 * the reset control, the completion banner, the roll-over at 33, and the exact
 * palette and sizes. Build it out of the components in src/components/.
 */
import React, {useState} from 'react';
import Box from './components/Box';
import {Platform} from 'react-native';
import Button from './components/Button';
import TouchButton from './components/TouchButton'
import Label from './components/Label';

export default function TasbiehScreen() {
//  Both values  must start from 0
  const [count, setCount] = useState(0);
  const [cycles, setCycles] = useState(0);

  // The functional form: the setter is handed the latest value rather than the
  // one captured when this function was created. Rapid presses drop counts the
  // other way round, so write it like this from the start.
  // hANDLES THE 33 ROLL-OVER: RESETS the count to 1 
  const handlePress = () => {
    setCount((c) => {
      if (c === 33){
        setCycles((cy) => cy + 1);
        return 1;
      }
      return c + 1;
    }
    );
  };

  const handleReset = () => {
    setCount(() => 0);
    setCycles(() => 0);
  };

  return (
    <Box
      testID="tasbieh-screen"
      style={{
        flex: 1,
        alignItems: 'center', 
        justifyContent: 'center', 
        paddingTop: 48, 
        backgroundColor:'#0B3D2E'
        }}>
      {/*Title */}
      <Label
      testID="app-title"
      style={{
        fontSize: 28,
        fontWeight: '700',
        color: '#F5F1E6',
        fontFamily: Platform.select({ios: 'Georgia', android: 'serif'})
      }}
      >
      Tasbieh Counter
      </Label>
      {/*Sub title*/}
      <Label
      testID="dhikr-phrase"
      style={{
        fontSize: 20,
        fontWeight: '500',
        color: '#C9A227',
        fontFamily: Platform.select({ios: 'Georgia', android: 'serif'})
      }}
      >
      SubhanAllah
      </Label>
      {/*Circular ring */}
      <Box
      testID="counter-ring"
      style={{
        width: 220,
        height: 220,
        borderRadius: 110,
        borderWidth: 6,
        borderColor: count === 33 ? '#C9A227' : '#F5F1E6',
        backgroundColor: '#0F4A38',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 40
      }}
      >
      <Label
      testID="count-value"
      style={{
        fontSize: 72,
        fontWeight: '800',
        color: '#F5F1E6'
      }}
      >
      {count}
      </Label>
      {/* Using absolute posiitoning to ensure the badge overlaps the ring on both OS */}
      <Box
      testID="target-badge"
      style={{
        position: 'absolute',
        top: -14,
        right: -14,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#C9A227',
        borderWidth: 3,
        borderColor: '#0B3D2E',
        zIndex: 20,
        elevation: 6,
        alignItems: 'center',
        justifyContent: 'center'
      }}
      >
      <Label
      testID="target-badge-label"
      style={{
        fontSize: 18,
        fontWeight: '700',
        color: '#0B3D2E'
      }}
      >
      33
      </Label>
      </Box>
      </Box>


      <Box style={{ flexDirection: 'row', marginTop: 32, alignItems: 'center' }}>
      <Label style={{ fontSize: 18, color: '#F5F1E6', marginRight: 12 }}>
       Completed Cycles:
      </Label>
      <Label 
      testID="cycle-value"
      style={{fontSize: 18, fontWeight: '600', color: '#F5F1E6'}}
      >
      {cycles}
      </Label>
      </Box>


      {/* Plain, neutral styling so the button looks like a button and you can
          see it react to a press. None of these are the lab's values -- the
          document gives you those, and replacing them is your job. */}
      <Button
        testID="count-button"
        label="Count"
        onPress={handlePress}
        style={{
          width: 240,
          height: 72,
          backgroundColor: '#14805E',
          paddingVertical: 14,
          paddingHorizontal: 36,
          borderWidth: 2,
          marginTop: 40,
          borderColor: '#C9A227',
          borderRadius: 36,
          alignItems: 'center',
          justifyContent: 'center'
        }}
        pressedStyle={{opacity: 0.7, backgroundColor: '#0F6B4E'}}
        textStyle={{ fontSize: 24, fontWeight: '600', color: '#F5F1E6'}}
      />

      <TouchButton
      testID="reset-button"
      label="Reset"
      onPress={handleReset}
      activeOpacity={0.6}
      style={{
        paddingVertical: 12,
        paddingHorizontal: 28,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#F5F1E6',
        backgroundColor: 'transparent',
        marginTop: 16,
        alignItems: 'center',
        justifyContent: 'center'
      }}
      textStyle={{color: '#F5F1E6', fontSize: 16}}
      />
{/* Conditionally rendered a the last child so it overlays the top of the screen wgen count hits 33 */}
      {count === 33 && (
        <Box
              testID="completion-banner"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                backgroundColor: '#C9A227',
                paddingVertical: 14,
                zIndex: 50,
                elevation: 12,
                alignItems: 'center'
              }}
              />
      )}
    </Box>
  );
}
