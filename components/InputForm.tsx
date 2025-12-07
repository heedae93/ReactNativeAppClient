import React from 'react';
import { StyleSheet, TextInput, View, Button } from 'react-native';

const InputForm: React.FC = () => {
    return (
        <View style={styles.container}>
            <TextInput placeholder="Todo Input" style={styles.input} />
            <Button title="Add" onPress={() => { }} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    input: {
        flex: 1,
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginRight: 10,
        paddingHorizontal: 10,
    },
});

export default InputForm;
