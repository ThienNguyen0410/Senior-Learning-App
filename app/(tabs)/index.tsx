import React, {useState} from "react";
import { View, ScrollView, TextInput, Image, ImageBackground, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router"; 
import { StatusBar } from "react-native";

<StatusBar backgroundColor="#E3F2FD" barStyle="dark-content" />
export default (props:any) => {
	const [textInput1, onChangeTextInput1] = useState('');
	return (
		<SafeAreaView 
      style={{
        flex: 1,
        backgroundColor: "#E3F2FD",
      }}
    >
      <ScrollView
        contentContainerStyle={{
          paddingTop: 20,
        }}
      >
				<TextInput
					placeholder={"Xin chào!\n Hôm nay bạn khỏe không"}
					value={textInput1}
					onChangeText={onChangeTextInput1}
          multiline={true}
					style={{
						color: "#1F2937",
						fontSize: 20,
            fontWeight: "bold",
            textAlign: "center",
            textAlignVertical: "center",
						marginBottom: 50,
						marginHorizontal: 31,
						backgroundColor: "#FFFFFF",
						borderColor: "#FFFFFF",
						borderRadius: 20,
						borderWidth: 1,
						paddingVertical: 31,
						paddingHorizontal: 22,
						shadowColor: "#00000040",
						shadowOpacity: 0.3,
						shadowOffset: {
						    width: 0,
						    height: 4
						},
						shadowRadius: 4,
						elevation: 4,
					}}
				/>
				<View 
					style={{
						flexDirection: "row",
						alignItems: "center",
						marginBottom: 22,
						marginLeft: 21,
						marginRight: 5,
					}}>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b286e585-78b7-411e-9491-e824cfa5fb46"}} 
						resizeMode = {"stretch"}
						style={{
							width: 89,
							height: 89,
							marginRight: 28,
						}}
					/>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/12888e3d-581f-4058-9d24-4cde89c3e036"}} 
						resizeMode = {"stretch"}
						style={{
							height: 133,
							flex: 1,
							marginRight: 22,
						}}
					/>
					<Image
						source = {{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/db8c1300-b5fb-48fc-b4a1-5d97373bdd0b"}} 
						resizeMode = {"stretch"}
						style={{
							height: 104,
							flex: 1,
						}}
					/>
				</View>
				<ImageBackground 
					source={{uri: "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/30833010-5dec-4f70-8ba9-4c6c9bf98908"}} 
					resizeMode = {'stretch'}
					style={{
						alignItems: "center",
						paddingVertical: 72,
						marginBottom: 48,
						marginHorizontal: 46,
					}}
					>
          <TouchableOpacity onPress={() => router.push("/option")}>
            <Text
              style={{
                color: "#1F2937",
                fontSize: 40,
              }}
            >
              Bắt đầu
            </Text>
          </TouchableOpacity>
				</ImageBackground>
			</ScrollView>
		</SafeAreaView>
	)
}