import { router } from "expo-router";
import React, { useState } from "react";
import { Dimensions, Image, ImageBackground, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E3F2FD",
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: screenHeight * 0.02,
    paddingBottom: screenHeight * 0.05,
    minHeight: screenHeight,
  },
  searchInput: {
    color: "#1F2937",
    fontSize: screenWidth * 0.05,
    fontWeight: "bold",
    textAlign: "center",
    textAlignVertical: "center",
    marginBottom: screenHeight * 0.06,
    marginHorizontal: screenWidth * 0.06,
    backgroundColor: "#FFFFFF",
    borderColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: screenHeight * 0.03,
    paddingHorizontal: screenWidth * 0.05,
    shadowColor: "#00000040",
    shadowOpacity: 0.3,
    shadowOffset: {
      width: 0,
      height: 4
    },
    shadowRadius: 4,
    elevation: 4,
  },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: screenHeight * 0.03,
    marginHorizontal: screenWidth * 0.03,
  },
  cardImage1: {
    width: screenWidth * 0.25,
    height: screenWidth * 0.25,
    marginRight: screenWidth * 0.06,
  },
  cardImage2: {
    height: screenWidth * 0.35,
    flex: 1,
    marginRight: screenWidth * 0.04,
  },
  cardImage3: {
    height: screenWidth * 0.28,
    flex: 1,
  },
  startButton: {
    alignItems: "center",
    paddingVertical: screenHeight * 0.08,
    marginBottom: screenHeight * 0.06,
    marginHorizontal: screenWidth * 0.1,
  },
  startButtonText: {
    color: "#1F2937",
    fontSize: screenWidth * 0.1,
    fontWeight: "bold",
  },
});

<StatusBar backgroundColor="#E3F2FD" barStyle="dark-content" />
export default (props:any) => {
	const [textInput1, onChangeTextInput1] = useState('');
	return (
		<SafeAreaView 
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
	        <TextInput
          placeholder={"Xin chào!\n Hôm nay bạn khỏe không"}
          value={textInput1}
          onChangeText={onChangeTextInput1}
          multiline={true}
          style={styles.searchInput}
        />
	        <View 
          style={styles.cardRow}>
          <Image
            source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b286e585-78b7-411e-9491-e824cfa5fb46"}} 
            resizeMode = {"stretch"}
            style={styles.cardImage1}
          />
          <Image
            source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/12888e3d-581f-4058-9d24-4cde89c3e036"}} 
            resizeMode = {"stretch"}
            style={styles.cardImage2}
          />
          <Image
            source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/db8c1300-b5fb-48fc-b4a1-5d97373bdd0b"}} 
            resizeMode = {"stretch"}
            style={styles.cardImage3}
          />
        </View>
	        <ImageBackground 
          source={{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/30833010-5dec-4f70-8ba9-4c6c9bf98908"}} 
          resizeMode = {'stretch'}
          style={styles.startButton}
        >
          <TouchableOpacity onPress={() => router.push("/option")}>
            <Text style={styles.startButtonText}>
              Bắt đầu
            </Text>
          </TouchableOpacity>
        </ImageBackground>
      </ScrollView>
    </SafeAreaView>
  )
}