import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  House,
  Wrench,
  User2,
  LayoutDashboard,
  MessageCircleMore,
  Users,
} from 'lucide-react-native';

// Auth Screens
import Onboarding from './screens/auth/Onboarding';
import Welcome from './screens/auth/Welcome';
import Login from './screens/auth/Login';
import RegisterHome from './screens/auth/RegisterHome';
import EmailRegister from './screens/auth/EmailRegister';
import ForgotPassword from './screens/auth/ForgotPassword';

// Customer Screens
import Home from './screens/customer/Home';
import NearbyWorkshops from './screens/customer/NearbyWorkshops';
import WorkshopDetails from './screens/customer/WorkshopDetails';
import Profile from './screens/customer/Profile';

// Workshop Owner Screens
import OwnerDashboard from './screens/owner/OwnerDashboard';
import ManageWorkshop from './screens/owner/ManageWorkshop';
import OwnerProfile from './screens/owner/OwnerProfile';
import OwnerCommunication from './screens/owner/OwnerCommunication';

// Admin Screens
import AdminDashboard from './screens/admin/AdminDashboard';
import ManageUsers from './screens/admin/ManageUsers';
import ManageWorkshops from './screens/admin/ManageWorkshops';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabScreenOptions = {
  headerShown: false,
  tabBarActiveTintColor: '#EA580C',
  tabBarInactiveTintColor: '#98A2B3',
  tabBarStyle: {
    height: 64,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E4E7EC',
    elevation: 0,
  },
  tabBarLabelStyle: {
    fontSize: 11,
    fontWeight: '600',
  },
};

const CustomerTabs = () => (
  <Tab.Navigator screenOptions={tabScreenOptions}>
    <Tab.Screen
      name="Home"
      component={Home}
      options={{
        tabBarIcon: ({ color, size, focused }) => (
          <House size={size} color={color} strokeWidth={focused ? 2.4 : 1.9} />
        ),
      }}
    />

    <Tab.Screen
      name="NearbyWorkshops"
      component={NearbyWorkshops}
      options={{
        title: 'Nearby',
        tabBarIcon: ({ color, size, focused }) => (
          <Wrench size={size} color={color} strokeWidth={focused ? 2.4 : 1.9} />
        ),
      }}
    />

    <Tab.Screen
      name="Profile"
      component={Profile}
      options={{
        tabBarIcon: ({ color, size, focused }) => (
          <User2 size={size} color={color} strokeWidth={focused ? 2.4 : 1.9} />
        ),
      }}
    />
  </Tab.Navigator>
);

const OwnerTabs = () => (
  <Tab.Navigator screenOptions={tabScreenOptions}>
    <Tab.Screen
      name="OwnerDashboard"
      component={OwnerDashboard}
      options={{
        title: 'Dashboard',
        tabBarIcon: ({ color, size, focused }) => (
          <LayoutDashboard
            size={size}
            color={color}
            strokeWidth={focused ? 2.4 : 1.9}
          />
        ),
      }}
    />

    <Tab.Screen
      name="ManageWorkshop"
      component={ManageWorkshop}
      options={{
        title: 'My Workshop',
        tabBarIcon: ({ color, size, focused }) => (
          <Wrench size={size} color={color} strokeWidth={focused ? 2.4 : 1.9} />
        ),
      }}
    />

    <Tab.Screen
      name="OwnerCommunication"
      component={OwnerCommunication}
      options={{
        title: 'Messages',
        tabBarIcon: ({ color, size, focused }) => (
          <MessageCircleMore
            size={size}
            color={color}
            strokeWidth={focused ? 2.4 : 1.9}
          />
        ),
      }}
    />

    <Tab.Screen
      name="OwnerProfile"
      component={OwnerProfile}
      options={{
        title: 'Profile',
        tabBarIcon: ({ color, size, focused }) => (
          <User2 size={size} color={color} strokeWidth={focused ? 2.4 : 1.9} />
        ),
      }}
    />
  </Tab.Navigator>
);

const AdminTabs = () => (
  <Tab.Navigator screenOptions={tabScreenOptions}>
    <Tab.Screen
      name="AdminDashboard"
      component={AdminDashboard}
      options={{
        title: 'Dashboard',
        tabBarIcon: ({ color, size, focused }) => (
          <LayoutDashboard
            size={size}
            color={color}
            strokeWidth={focused ? 2.4 : 1.9}
          />
        ),
      }}
    />

    <Tab.Screen
      name="ManageUsers"
      component={ManageUsers}
      options={{
        title: 'Users',
        tabBarIcon: ({ color, size, focused }) => (
          <Users size={size} color={color} strokeWidth={focused ? 2.4 : 1.9} />
        ),
      }}
    />

    <Tab.Screen
      name="ManageWorkshops"
      component={ManageWorkshops}
      options={{
        title: 'Workshops',
        tabBarIcon: ({ color, size, focused }) => (
          <Wrench size={size} color={color} strokeWidth={focused ? 2.4 : 1.9} />
        ),
      }}
    />
  </Tab.Navigator>
);

const Routes = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Onboarding"
        screenOptions={{ headerShown: false }}
      >
        {/* Authentication */}
        <Stack.Screen name="Onboarding" component={Onboarding} />
        <Stack.Screen name="Welcome" component={Welcome} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="RegisterHome" component={RegisterHome} />
        <Stack.Screen name="EmailRegister" component={EmailRegister} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />

        {/* Customer */}
        <Stack.Screen name="CustomerTabs" component={CustomerTabs} />
        <Stack.Screen name="WorkshopDetails" component={WorkshopDetails} />

        {/* Workshop Owner */}
        <Stack.Screen name="OwnerTabs" component={OwnerTabs} />

        {/* Admin */}
        <Stack.Screen name="AdminTabs" component={AdminTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Routes;
