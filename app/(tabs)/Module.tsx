import React from "react";
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {router} from "expo-router"

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#E3F2FD",
	},
	scrollView: {
		flex: 1,
		backgroundColor: "#E3F2FD",
		paddingVertical: screenHeight * 0.01,
	},
	headerBox: {
		backgroundColor: "#F0FDF4",
		borderRadius: 20,
		paddingVertical: screenHeight * 0.03,
		paddingHorizontal: screenWidth * 0.04,
		marginHorizontal: screenWidth * 0.06,
		marginBottom: screenHeight * 0.02,
	},
	headerText: {
		color: "#000000",
		fontSize: screenWidth * 0.11,
	},
	centerImage: {
		alignItems: "center",
		marginBottom: screenHeight * 0.02,
	},
	centerImageStyle: {
		width: screenWidth * 0.26,
		height: screenWidth * 0.26,
	},
	buttonRow: {
		flexDirection: "row",
		justifyContent: "space-between",
		backgroundColor: "#2F53AD",
		borderRadius: 20,
		marginBottom: screenHeight * 0.1,
		marginHorizontal: screenWidth * 0.07,
		shadowColor: "#00000040",
		shadowOpacity: 0.3,
		shadowOffset: {
			width: 0,
			height: 4
		},
		shadowRadius: 4,
		elevation: 4,
		paddingVertical: screenHeight * 0.03,
		paddingHorizontal: screenWidth * 0.05,
	},
	buttonText: {
		color: "#FFFFFF",
		fontSize: screenWidth * 0.11,
		fontWeight: "bold",
		textAlignVertical: "center",
		flex: 1,
	},
	buttonImage: {
		width: screenWidth * 0.2,
		height: screenWidth * 0.2,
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
						{"Bây giờ chúng ta sẽ cùng..."}
					</Text>
				</View>
				<View 
					style={styles.centerImage}>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/cf633915-0430-45b2-92d4-0abe2eb3880f"}} 
						resizeMode = {"stretch"}
						style={styles.centerImageStyle}
					/>
				</View>

				<TouchableOpacity onPress={() => router.push("/study")}>
				<View 
					style={styles.buttonRow}>
					<Text 
						style={styles.buttonText}>
						{"Học bài "}
					</Text>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/c6a9ea3e-b17f-46f0-acbf-b1e51094124d"}} 
						resizeMode = {"stretch"}
						style={styles.buttonImage}
					/>
				</View>
				</TouchableOpacity>

				<TouchableOpacity onPress={() => router.push("/practice")}>
                <View 
					style={styles.buttonRow}>
					<Text 
						style={styles.buttonText}>
						{"Luyện tập "}
					</Text>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/5a57af0e-62dc-4568-a47b-c8f457e74511"}} 
						resizeMode = {"stretch"}
						style={styles.buttonImage}
					/>
				</View>
				</TouchableOpacity>


				<TouchableOpacity onPress={() => router.push("/test")}>
				<View 
					style={styles.buttonRow}>
					<Text 
						style={styles.buttonText}>
						{"Kiểm tra"}
					</Text>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b8aa7d49-99c5-47f9-bd45-7e9fefac4d03"}} 
						resizeMode = {"stretch"}
						style={styles.buttonImage}
					/>
				</View>

				</TouchableOpacity>
			</ScrollView>
		</SafeAreaView>
	)
}