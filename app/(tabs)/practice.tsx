import React from "react";
import { View, ScrollView, TouchableOpacity, Text, Image, } from "react-native";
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
					backgroundColor: "#E3F2FD",
					paddingTop: 15,
				}}>
				<View 
					style={{
						marginBottom: 11,
						marginLeft: 12,
						marginRight: 30,
					}}>
					<TouchableOpacity 
						style={{
							alignSelf: "flex-start",
							backgroundColor: "#B30B0B",
							borderRadius: 20,
							paddingVertical: 6,
							paddingHorizontal: 24,
						}} onPress={()=>alert('Pressed!')}>
						<Text 
							style={{
								color: "#FFFFFF",
								fontSize: 20,
								fontWeight: "bold",
							}}>
							{"Thoát"}
						</Text>
					</TouchableOpacity>
					<View 
						style={{
							alignItems: "flex-end",
						}}>
						<Text 
							style={{
								color: "#0D47A1",
								fontSize: 20,
								marginRight: 14,
							}}>
							{"Bài 1/10"}
						</Text>
					</View>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/09c82fa0-7b49-43e6-9878-c386999b2d9f"}} 
						resizeMode = {"stretch"}
						style={{
							height: 331,
							marginLeft: 29,
						}}
					/>
				</View>
				<View 
					style={{
						alignItems: "center",
						marginBottom: 3,
					}}>
					<Text 
						style={{
							color: "#8B0000",
							fontSize: 32,
						}}>
						{"Con mèo là?"}
					</Text>
				</View>
				<TouchableOpacity 
					style={{
						alignItems: "center",
						backgroundColor: "#FFFFFF",
						borderColor: "#BBDEFB",
						borderRadius: 20,
						borderWidth: 2,
						paddingVertical: 7,
						marginBottom: 23,
						marginHorizontal: 27,
					}} onPress={()=>alert('Pressed!')}>
					<Text 
						style={{
							color: "#0D47A1",
							fontSize: 32,
						}}>
						{"A. Cat"}
					</Text>
				</TouchableOpacity>
				<View 
					style={{
						alignItems: "center",
						backgroundColor: "#FFFFFF",
						borderColor: "#BBDEFB",
						borderRadius: 20,
						borderWidth: 2,
						paddingTop: 20,
						marginBottom: 23,
						marginHorizontal: 27,
					}}>
					<View 
						style={{
							marginBottom: 6,
						}}>
						<Text 
							style={{
								color: "#FFFFFF",
								fontSize: 32,
							}}>
							{"B. Dog"}
						</Text>
						<Text 
							style={{
								color: "#0D47A1",
								fontSize: 32,
							}}>
							{"B. Dog"}
						</Text>
					</View>
				</View>
				<TouchableOpacity 
					style={{
						alignItems: "center",
						backgroundColor: "#FFFFFF",
						borderColor: "#BBDEFB",
						borderRadius: 20,
						borderWidth: 2,
						paddingVertical: 18,
						marginBottom: 32,
						marginHorizontal: 30,
					}} onPress={()=>alert('Pressed!')}>
					<View >
						<Text 
							style={{
								color: "#FFFFFF",
								fontSize: 32,
							}}>
							{"C. Fish"}
						</Text>
						<Text 
							style={{
								color: "#0D47A1",
								fontSize: 32,
							}}>
							{"C. Fish"}
						</Text>
					</View>
				</TouchableOpacity>
				<TouchableOpacity 
					style={{
						alignItems: "center",
						backgroundColor: "#FFFFFF",
						borderColor: "#BBDEFB",
						borderRadius: 20,
						borderWidth: 2,
						paddingVertical: 7,
						marginBottom: 44,
						marginHorizontal: 30,
					}} onPress={()=>alert('Pressed!')}>
					<Text 
						style={{
							color: "#0D47A1",
							fontSize: 32,
						}}>
						{"D. Pig"}
					</Text>
				</TouchableOpacity>
				<View 
					style={{
						alignItems: "center",
						marginBottom: 36,
					}}>
					<TouchableOpacity 
						style={{
							backgroundColor: "#1E5E21",
							borderRadius: 50,
							paddingVertical: 12,
							paddingHorizontal: 55,
						}} onPress={()=>alert('Pressed!')}>
						<Text 
							style={{
								color: "#FFFFFF",
								fontSize: 32,
								fontWeight: "bold",
							}}>
							{"Kiểm tra"}
						</Text>
					</TouchableOpacity>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}