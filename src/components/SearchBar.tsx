/* eslint-disable prettier/prettier */
import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-elements';

interface SearchBarProps {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    onClear?: () => void;
}

const RecipeSearchBar = ({
    value,
    onChangeText,
    placeholder = 'Search recipes...',
    onClear = () => onChangeText('')
}: SearchBarProps) => {
    return (
        <View style={styles.container}>
            <Icon
                name="search"
                size={20}
                color="#666"
                style={styles.searchIcon}
            />
            <TextInput
                testID="recipe-search-bar"
                style={styles.input}
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                placeholderTextColor="#666"
                returnKeyType="search"
            />
            {value.length > 0 && (
                <TouchableOpacity onPress={onClear} testID="clear-search">
                    <Icon
                        name="close"
                        size={20}
                        color="#666"
                        style={styles.clearIcon}
                    />
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        borderRadius: 8,
        paddingHorizontal: 12,
        height: 40,
        marginHorizontal: 16,
        marginVertical: 8,
    },
    searchIcon: {
        marginRight: 8,
    },
    clearIcon: {
        marginLeft: 8,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#333',
        padding: 0,
    },
});

export default RecipeSearchBar;
