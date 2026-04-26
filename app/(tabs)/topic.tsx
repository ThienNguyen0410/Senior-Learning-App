import React from "react";
import { View, ScrollView, Text, } from "react-native";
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
					paddingTop: 54,
				}}>
				<View 
					style={{
						backgroundColor: "#F0FDF4",
						borderRadius: 20,
						paddingVertical: 22,
						paddingHorizontal: 23,
						marginBottom: 81,
						marginHorizontal: 22,
					}}>
					<Text 
						style={{
							color: "#000000",
							fontSize: 48,
							textAlign: "center",
						}}>
						{"Chọn chủ đề bạn thích nào"}
					</Text>
				</View>
				<View 
					style={{
						backgroundColor: "#2F53AD",
						borderRadius: 20,
						paddingVertical: 31,
						paddingLeft: 30,
						marginBottom: 92,
						marginHorizontal: 25,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}>
					<Text 
						style={{
							color: "#FFFFFF",
							fontSize: 48,
							fontWeight: "bold",
						}}>
						{"Gia đình"}
					</Text>
				</View>
				<View 
					style={{
						backgroundColor: "#2F53AD",
						borderRadius: 20,
						paddingVertical: 27,
						paddingLeft: 29,
						marginBottom: 93,
						marginHorizontal: 25,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}>
					<Text 
						style={{
							color: "#FFFFFF",
							fontSize: 48,
							fontWeight: "bold",
						}}>
						{"Động vật"}
					</Text>
				</View>
				<View 
					style={{
						backgroundColor: "#2F53AD",
						borderRadius: 20,
						paddingVertical: 29,
						paddingLeft: 37,
						marginBottom: 48,
						marginHorizontal: 22,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}>
					<Text 
						style={{
							color: "#FFFFFF",
							fontSize: 48,
							fontWeight: "bold",
						}}>
						{"Quan cảnh"}
					</Text>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}