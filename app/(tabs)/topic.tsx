import React from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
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
		paddingTop: screenHeight * 0.065,
	},
	headerBox: {
		backgroundColor: "#F0FDF4",
		borderRadius: 20,
		paddingVertical: screenHeight * 0.03,
		paddingHorizontal: screenWidth * 0.05,
		marginBottom: screenHeight * 0.1,
		marginHorizontal: screenWidth * 0.05,
	},
	headerText: {
		color: "#000000",
		fontSize: screenWidth * 0.12,
		textAlign: "center",
	},
	topicButton: {
		backgroundColor: "#2F53AD",
		borderRadius: 20,
		paddingVertical: screenHeight * 0.04,
		paddingLeft: screenWidth * 0.08,
		marginBottom: screenHeight * 0.11,
		marginHorizontal: screenWidth * 0.06,
		shadowColor: "#00000040",
		shadowOpacity: 0.3,
		shadowOffset: {
			width: 0,
			height: 4
		},
		shadowRadius: 4,
		elevation: 4,
	},
	topicText: {
		color: "#FFFFFF",
		fontSize: screenWidth * 0.12,
		fontWeight: "bold",
	},
});

export default (props:any) => {
	return (
		<SafeAreaView 
			style={styles.container}>
			<ScrollView  
				style={styles.scrollView}
				contentContainerStyle={{ paddingBottom: screenHeight * 0.06 }}>
				<View 
					style={styles.headerBox}>
					<Text 
						style={styles.headerText}>
						{"Chọn chủ đề bạn thích nào"}
					</Text>
				</View>
				<View 
					style={styles.topicButton}>
					<Text 
						style={styles.topicText}>
						{"Gia đình"}
					</Text>
				</View>
				<View 
					style={styles.topicButton}>
					<Text 
						style={styles.topicText}>
						{"Động vật"}
					</Text>
				</View>
				<View 
					style={styles.topicButton}>
					<Text 
						style={styles.topicText}>
						{"Quan cảnh"}
					</Text>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}