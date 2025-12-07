import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, SafeAreaView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const MainScreen = ({ navigation }: Props) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.mainContent}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {/* Header Content */}
                    <View style={styles.topSection}>
                        <Text style={styles.headerTitle}>홈</Text>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>인기 댕댕이</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storyList}>
                            {[1, 2, 3, 4].map((item) => (
                                <View key={item} style={styles.storyCard}>
                                    <View style={styles.storyImage} />
                                    <Text style={styles.storyName}>멍멍이 {item}</Text>
                                </View>
                            ))}
                        </ScrollView>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>최신 글</Text>
                        {[1, 2, 3].map((item) => (
                            <TouchableOpacity key={item} style={styles.feedCard}>
                                <Text style={styles.feedTitle}>오늘 산책하기 너무 좋은 날씨네요! {item}</Text>
                                <Text style={styles.feedContent}>우리 강아지랑 같이 한강 공원 다녀왔는데...</Text>
                                <View style={styles.feedFooter}>
                                    <Text style={styles.feedAuthor}>김철수</Text>
                                    <Text style={styles.feedDate}>10분 전</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
            </View>

            {/* Custom Bottom Navigation Bar */}
            <View style={styles.bottomBar}>
                <TouchableOpacity style={styles.tabItem} activeOpacity={0.7}>
                    <Ionicons name="home" size={24} color="#3182f6" />
                    <Text style={[styles.tabText, { color: '#3182f6' }]}>홈</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.tabItem}
                    onPress={() => navigation.navigate('Todo')}
                    activeOpacity={0.7}
                >
                    <Ionicons name="checkbox-outline" size={24} color="#b0b8c1" />
                    <Text style={styles.tabText}>할일</Text>
                </TouchableOpacity>

                {/* Central Camera Button - Inline */}
                <TouchableOpacity
                    style={styles.tabItem}
                    onPress={() => navigation.navigate('Camera')}
                    activeOpacity={0.9}
                >
                    <View style={styles.cameraButtonInner}>
                        <Ionicons name="camera" size={28} color="white" />
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.tabItem}
                    onPress={() => navigation.replace('Login')}
                    activeOpacity={0.7}
                >
                    <Ionicons name="person-outline" size={24} color="#b0b8c1" />
                    <Text style={styles.tabText}>마이</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f2f4f6',
    },
    mainContent: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 80, // Space for bottom bar
    },
    topSection: {
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 8,
        backgroundColor: '#f2f4f6',
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#191f28',
    },
    section: {
        marginTop: 24,
        paddingHorizontal: 24,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333d4b',
        marginBottom: 16,
    },
    storyList: {
        marginHorizontal: -24,
        paddingHorizontal: 24,
    },
    storyCard: {
        marginRight: 16,
        alignItems: 'center',
    },
    storyImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#ddd',
        marginBottom: 8,
    },
    storyName: {
        fontSize: 12,
        color: '#4e5968',
    },
    feedCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    feedTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#191f28',
        marginBottom: 8,
    },
    feedContent: {
        fontSize: 14,
        color: '#8b95a1',
        marginBottom: 12,
        lineHeight: 20,
    },
    feedFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    feedAuthor: {
        fontSize: 12,
        color: '#8b95a1',
    },
    feedDate: {
        fontSize: 12,
        color: '#8b95a1',
    },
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
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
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
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabText: {
        fontSize: 10,
        marginTop: 4,
        fontWeight: '600',
        color: '#b0b8c1',
    },
});

export default MainScreen;
