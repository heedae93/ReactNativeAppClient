import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const TodoItem: React.FC = () => {
    return (
        <View style={styles.item}>
            <Text>Todo Item</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    item: {
        padding: 16,
        marginTop: 16,
        borderColor: '#bbb',
        borderWidth: 1,
        borderStyle: 'dashed',
        borderRadius: 10,
    },
});

export default TodoItem;
