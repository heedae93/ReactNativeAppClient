import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import MainScreen from '../screens/MainScreens';
import TodoScreen from '../screens/TodoScreen';
import MyPageScreen from '../screens/MyPageScreen';
import { RootStackParamList, BottomTabParamList } from '../types';

const Tab = createBottomTabNavigator<BottomTabParamList>();

const CustomTabBar = ({ state, descriptors, navigation }: any) => {
    const rootNavigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    return (
        <View style={styles.bottomBar}>
            {state.routes.map((route: any, index: number) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                let iconName: any = 'home';
                if (route.name === 'Home') iconName = 'home';
                else if (route.name === 'Todo') iconName = 'checkbox-outline';
                else if (route.name === 'MyPage') iconName = 'person-outline';

                const color = isFocused ? '#3182f6' : '#b0b8c1';

                const TabItem = (
                    <TouchableOpacity
                        key={route.key}
                        style={styles.tabItem}
                        onPress={onPress}
                        activeOpacity={0.7}
                    >
                        <Ionicons name={iconName} size={24} color={color} />
                        <Text style={[styles.tabText, { color }]}>{label}</Text>
                    </TouchableOpacity>
                );

                if (route.name === 'Todo') {
                    return (
                        <React.Fragment key={route.key}>
                            {TabItem}
                            <TouchableOpacity
                                style={styles.tabItem}
                                onPress={() => rootNavigation.navigate('Camera')}
                                activeOpacity={0.9}
                            >
                                <View style={styles.cameraButtonInner}>
                                    <Ionicons name="camera" size={28} color="white" />
                                </View>
                            </TouchableOpacity>
                        </React.Fragment>
                    );
                }

                return TabItem;
            })}
        </View>
    );
};

const BottomTabNavigator = () => {
    return (
        <Tab.Navigator
            tabBar={(props) => <CustomTabBar {...props} />}
            screenOptions={{
                headerShown: false,
            }}
        >
            <Tab.Screen name="Home" component={MainScreen} options={{ title: '홈' }} />
            <Tab.Screen name="Todo" component={TodoScreen} options={{ title: '할일' }} />
            <Tab.Screen name="MyPage" component={MyPageScreen} options={{ title: '마이페이지' }} />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    bottomBar: {
        flexDirection: 'row',
        backgroundColor: '#ffffff',
        paddingVertical: 12,
        paddingHorizontal: 24,
        paddingBottom: Platform.OS === 'ios' ? 34 : 12,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 10,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabText: {
        fontSize: 10,
        marginTop: 4,
        fontWeight: '600',
    },
    cameraButtonInner: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#3182f6',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#3182f6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
        marginBottom: 8,
    },
});

export default BottomTabNavigator;
