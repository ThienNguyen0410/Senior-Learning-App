import { router } from "expo-router";
import React from "react";
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#FFFFFF",
	},
	scrollView: {
		flex: 1,
		backgroundColor: "#E3F2FD",
		paddingTop: screenHeight * 0.06,
	},
	headerBox: {
		backgroundColor: "#F0FDF4",
		borderRadius: 20,
		paddingTop: screenHeight * 0.035,
		paddingHorizontal: screenWidth * 0.055,
		marginBottom: screenHeight * 0.03,
		marginHorizontal: screenWidth * 0.06,
	},
	headerText: {
		color: "#000000",
		fontSize: screenWidth * 0.12,
		textAlign: "center",
		marginBottom: screenHeight * 0.02,
	},
	languageCard: {
		flexDirection: "row",
		justifyContent: "flex-end",
		backgroundColor: "#FFFFFF",
		borderRadius: 20,
		marginBottom: screenHeight * 0.1,
		marginHorizontal: screenWidth * 0.06,
		shadowColor: "#00000040",
		shadowOpacity: 0.3,
		shadowOffset: {
			width: 0,
			height: 4
		},
		shadowRadius: 4,
		elevation: 4,
		paddingVertical: screenHeight * 0.02,
		paddingHorizontal: screenWidth * 0.03,
	},
	languageText: {
		color: "#1F2937",
		fontSize: screenWidth * 0.1,
		flex: 1,
		textAlignVertical: "center",
	},
	languageImage: {
		width: screenWidth * 0.22,
		height: screenWidth * 0.22,
	},
});

export default (props:any) => {
	return (
		<SafeAreaView 
			style={styles.container}>
			<ScrollView  
				style={styles.scrollView}
				contentContainerStyle={{ paddingBottom: screenHeight * 0.05 }}>
				<View 
					style={styles.headerBox}>
					<Text 
						style={styles.headerText}>
						{"Hôm nay bạn muốn học gì?"}
					</Text>
				</View>
				<View 
					style={styles.languageCard}>
                    <TouchableOpacity onPress = {() => router.push("/Module")} style={{flex: 1, justifyContent: 'center', paddingRight: screenWidth * 0.03}}>
                        <Text 
                            style={styles.languageText}>
                            {"Tiếng Anh"}
                        </Text>
                    </TouchableOpacity>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/c61521e3-fdfd-48d6-82d2-496e683c85c8"}} 
						resizeMode = {"stretch"}
						style={styles.languageImage}
					/>
				</View>
				<View 
					style={styles.languageCard}>

                    <TouchableOpacity onPress = {() => router.push("/Module")} style={{flex: 1, justifyContent: 'center', paddingRight: screenWidth * 0.03}}>
                        <Text 
                            style={styles.languageText}>
                            {"Tiếng Trung"}
                        </Text>
                    </TouchableOpacity>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/a4c72145-dc06-4ffb-bad6-2ec94da630c3"}} 
						resizeMode = {"stretch"}
						style={styles.languageImage}
					/>
				</View>
				<View 
					style={styles.languageCard}>

                    <TouchableOpacity onPress={() => router.push("/Module")} style={{flex: 1, justifyContent: 'center', paddingRight: screenWidth * 0.03}}>
                        <Text 
                            style={styles.languageText}>
                            {"Tiếng Nhật"}
                        </Text>
                    </TouchableOpacity>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/59113fcb-1dc7-4eef-892c-70948ff5bb9a"}} 
						resizeMode = {"stretch"}
						style={styles.languageImage}
					/>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}