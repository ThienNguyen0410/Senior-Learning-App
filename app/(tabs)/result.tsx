import React from "react";
import { View, ScrollView, Text, Image, TouchableOpacity, } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default (props:any) => {
	return (
		<SafeAreaView 
			style={{
				flex: 1,
				backgroundColor: "#FFFFFF",
			}}>
			<ScrollView  
				style={{
					flex: 1,
					backgroundColor: "#0FF017",
				}}>
				<View 
					style={{
						backgroundColor: "#E3F2FD",
						paddingTop: 71,
					}}>
					<View 
						style={{
							alignItems: "center",
							marginBottom: 48,
						}}>
						<Text 
							style={{
								color: "#000000",
								fontSize: 40,
								textAlign: "center",
								width: 293,
							}}>
							{"Chúc mừng bạn hoàn thành bài kiểm tra"}
						</Text>
					</View>
					<View 
						style={{
							alignItems: "center",
							marginBottom: 64,
						}}>
						<Text 
							style={{
								color: "#000000",
								fontSize: 32,
								fontWeight: "bold",
							}}>
							{"Số câu đúng: 8/10"}
						</Text>
					</View>
					<View 
						style={{
							flexDirection: "row",
							alignItems: "center",
							marginBottom: 82,
							marginHorizontal: 47,
						}}>
						<View 
							style={{
								height: 41,
								flex: 1,
								backgroundColor: "#FFFFFF",
								borderColor: "#000000",
								borderRadius: 20,
								borderWidth: 1,
								marginLeft: 11,
								marginRight: 21,
							}}>
						</View>
						<Text 
							style={{
								color: "#000000",
								fontSize: 32,
							}}>
							{"80%"}
						</Text>
						<Image
							source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/114f500e-f988-47b4-8576-a8c029a93ebf"}} 
							resizeMode = {"stretch"}
							style={{
								position: "absolute",
								top: 0,
								bottom: 0,
								left: 0,
								width: 174,
								alignSelf: "stretch",
							}}
						/>
					</View>
					<View 
						style={{
							flexDirection: "row",
							justifyContent: "space-between",
							alignItems: "center",
							marginBottom: 355,
							marginLeft: 23,
							marginRight: 12,
						}}>
						<TouchableOpacity 
							style={{
								backgroundColor: "#1A237E",
								borderRadius: 50,
								paddingVertical: 9,
								paddingHorizontal: 16,
							}} onPress={()=>alert('Pressed!')}>
							<Text 
								style={{
									color: "#FFFFFF",
									fontSize: 32,
									fontWeight: "bold",
								}}>
								{"Làm lại"}
							</Text>
						</TouchableOpacity>
						<TouchableOpacity 
							style={{
								backgroundColor: "#1E5E21",
								borderRadius: 50,
								paddingVertical: 7,
								paddingHorizontal: 8,
							}} onPress={()=>alert('Pressed!')}>
							<Text 
								style={{
									color: "#FFFFFF",
									fontSize: 32,
									fontWeight: "bold",
								}}>
								{"Tiếp tục"}
							</Text>
						</TouchableOpacity>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}