import React from "react";
import { View, ScrollView, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {router} from "expo-router"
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
					paddingTop: 60,
				}}>
				<View 
					style={{
						backgroundColor: "#F0FDF4",
						borderRadius: 20,
						paddingTop: 36,
						paddingHorizontal: 25,
						marginBottom: 26,
						marginHorizontal: 23,
					}}>
					<Text 
						style={{
							color: "#000000",
							fontSize: 48,
							textAlign: "center",
							marginBottom: 19,
						}}>
						{"Hôm nay bạn muốn học gì?"}
					</Text>
				</View>
				<View 
					style={{
						flexDirection: "row",
						justifyContent: "flex-end",
						backgroundColor: "#FFFFFF",
						borderRadius: 20,
						marginBottom: 86,
						marginHorizontal: 23,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}>
                    <TouchableOpacity onPress = {() => router.push("/Module")}>
                        <Text 
                            style={{
                                color: "#1F2937",
                                fontSize: 40,
                                marginTop: 23,
                                marginRight: 20,
                            }}>
                            {"Tiếng Anh"}
                        </Text>
                    </TouchableOpacity>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/c61521e3-fdfd-48d6-82d2-496e683c85c8"}} 
						resizeMode = {"stretch"}
						style={{
							width: 95,
							height: 95,
							marginVertical: 5,
						}}
					/>
				</View>
				<View 
					style={{
						flexDirection: "row",
						justifyContent: "flex-end",
						alignItems: "center",
						backgroundColor: "#FFFFFF",
						borderRadius: 20,
						paddingVertical: 4,
						marginBottom: 86,
						marginHorizontal: 23,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}>

                    <TouchableOpacity onPress = {() => router.push("/Module")}>
                        <Text 
                            style={{
                                color: "#1F2937",
                                fontSize: 40,
                                marginRight: 7,
                            }}>
                            {"Tiếng Trung"}
                        </Text>
                    </TouchableOpacity>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/a4c72145-dc06-4ffb-bad6-2ec94da630c3"}} 
						resizeMode = {"stretch"}
						style={{
							width: 95,
							height: 95,
						}}
					/>
				</View>
				<View 
					style={{
						flexDirection: "row",
						justifyContent: "flex-end",
						backgroundColor: "#FFFFFF",
						borderRadius: 20,
						marginBottom: 48,
						marginHorizontal: 19,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}>

                    <TouchableOpacity onPress={() => router.push("/Module")}>
                        <Text 
                            style={{
                                color: "#1F2937",
                                fontSize: 40,
                                marginTop: 35,
                                marginRight: 12,
                            }}>
                            {"Tiếng Nhật"}
                        </Text>
                    </TouchableOpacity>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/59113fcb-1dc7-4eef-892c-70948ff5bb9a"}} 
						resizeMode = {"stretch"}
						style={{
							width: 95,
							height: 95,
							marginVertical: 10,
						}}
					/>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}