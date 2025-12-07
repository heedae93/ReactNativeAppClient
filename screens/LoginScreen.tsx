import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen = ({ navigation }: Props) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = () => {
        navigation.replace('MainTabs');
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    <View style={styles.header}>
                        <Image
                            source={require('../assets/dog-ai-logo.png')}
                            style={styles.illustration}
                            resizeMode="contain"
                        />
                        <Text style={styles.title}>AI 강아지 분석{'\n'}커뮤니티</Text>
                        <Text style={styles.subtitle}>우리 강아지의 모든 것을 스마트하게!</Text>
                    </View>

                    <View style={styles.form}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>이메일</Text>
                            <View style={styles.inputContainer}>
                                <Ionicons name="mail-outline" size={20} color="#8b95a1" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="example@dog.com"
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    placeholderTextColor="#b0b8c1"
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>비밀번호</Text>
                            <View style={styles.inputContainer}>
                                <Ionicons name="lock-closed-outline" size={20} color="#8b95a1" style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="비밀번호를 입력해주세요"
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!showPassword}
                                    placeholderTextColor="#b0b8c1"
                                />
                                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                                    <Ionicons name={showPassword ? "eye-outline" : "eye-off-outline"} size={20} color="#8b95a1" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <TouchableOpacity style={styles.forgotButton}>
                            <Text style={styles.forgotText}>비밀번호를 잊으셨나요?</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
                            <Text style={styles.loginButtonText}>로그인</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.divider}>
                        <View style={styles.line} />
                        <Text style={styles.dividerText}>또는</Text>
                        <View style={styles.line} />
                    </View>

                    <View style={styles.socialContainer}>
                        <TouchableOpacity style={[styles.socialButton, styles.kakaoButton]}>
                            <Ionicons name="chatbubble" size={20} color="#3c1e1e" />
                            <Text style={[styles.socialButtonText, styles.kakaoText]}>카카오로 시작</Text>
                        </TouchableOpacity>

                        <View style={styles.socialRow}>
                            <TouchableOpacity style={styles.iconButton}>
                                <Ionicons name="logo-google" size={22} color="#454545" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.iconButton}>
                                <Ionicons name="logo-apple" size={22} color="#000000" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>아직 계정이 없으신가요?</Text>
                        <TouchableOpacity>
                            <Text style={styles.signupText}>회원가입</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e3f2fd', // Sky blue background
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingBottom: 30,
    },
    header: {
        marginTop: 40,
        marginBottom: 30,
        alignItems: 'center',
    },
    illustration: {
        width: 140,
        height: 140,
        marginBottom: 20,
        borderRadius: 70, // Make it circular to hide square background
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#0d47a1', // Darker blue for title
        textAlign: 'center',
        lineHeight: 38,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#546e7a',
        textAlign: 'center',
    },
    form: {
        marginBottom: 24,
        backgroundColor: '#ffffff',
        padding: 24,
        borderRadius: 24,
        shadowColor: '#90caf9',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4e5968',
        marginBottom: 8,
        marginLeft: 4,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f9fafb',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#f2f4f6',
        paddingHorizontal: 16,
        height: 52,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#191f28',
    },
    eyeIcon: {
        padding: 4,
    },
    forgotButton: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    forgotText: {
        color: '#8b95a1',
        fontSize: 13,
        fontWeight: '500',
    },
    loginButton: {
        backgroundColor: '#3182f6',
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#3182f6',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 4,
    },
    loginButtonText: {
        color: '#ffffff',
        fontSize: 17,
        fontWeight: '700',
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#e5e8eb',
    },
    dividerText: {
        paddingHorizontal: 16,
        color: '#b0b8c1',
        fontSize: 13,
    },
    socialContainer: {
        marginBottom: 30,
        gap: 12,
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 52,
        borderRadius: 12,
    },
    socialButtonText: {
        fontSize: 15,
        fontWeight: '600',
    },
    kakaoButton: {
        backgroundColor: '#fee500',
    },
    kakaoText: {
        color: '#3c1e1e',
        fontSize: 15,
        fontWeight: '600',
        marginLeft: 8,
    },
    socialRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
    },
    iconButton: {
        width: 52,
        height: 52,
        borderRadius: 12,
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderColor: '#e5e8eb',
        justifyContent: 'center',
        alignItems: 'center',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    footerText: {
        color: '#8b95a1',
        fontSize: 14,
        marginRight: 8,
    },
    signupText: {
        color: '#3182f6',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default LoginScreen;
