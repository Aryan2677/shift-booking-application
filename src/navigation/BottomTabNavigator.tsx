import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MyShiftsScreen from '../screens/MyShiftsScreen/MyShiftsScreen';
import AvailableShiftsScreen from '../screens/AvailableShiftsScreen/AvailableShiftsScreen';
import CustomTabs from './CustomTabs/CustomTabs';
import { ScreenNames } from '../constants/screenNames';
import { STRINGS } from '../constants/strings';

export type BottomTabParamList = {
  [ScreenNames.MY_SHIFTS]: typeof MyShiftsScreen;
  [ScreenNames.AVAILABLE_SHIFTS]: typeof AvailableShiftsScreen;
};

const Tab = createBottomTabNavigator<BottomTabParamList>();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabs {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name={ScreenNames.MY_SHIFTS}
        component={MyShiftsScreen}
        options={{
          tabBarLabel: STRINGS.MY_SHIFTS,
        }}
      />
      <Tab.Screen
        name={ScreenNames.AVAILABLE_SHIFTS}
        component={AvailableShiftsScreen}
        options={{
          tabBarLabel: STRINGS.AVAILABLE_SHIFTS,
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
