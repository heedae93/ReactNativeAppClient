import React from 'react';
import { StyleSheet, View, Text, SafeAreaView } from 'react-native';
import InputForm from '../components/InputForm';
import TodoItem from '../components/TodoItem';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Todo'>;

const TodoScreen = ({ }: Props) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Text style={styles.title}>오늘의 산책/할일 Check</Text>
                <InputForm />
                <TodoItem />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#191f28',
    },
});

export default TodoScreen;
