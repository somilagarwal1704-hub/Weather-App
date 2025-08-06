import { MaterialCommunityIcons } from "@expo/vector-icons";
import Feather from '@expo/vector-icons/Feather';
import { Tabs } from "expo-router";

export default function Layout(){
     return(
          <Tabs screenOptions={{
               headerTitleAlign:"center",
          }}>
               <Tabs.Screen name="index" options={{
                    title:"Home",
                    tabBarIcon : function(){
                         return(
                              <MaterialCommunityIcons name="home" size={24} color="blue"/>
                         )
                    }
               }}/>
               <Tabs.Screen name="About" options={{
                    tabBarIcon : function(){
                         return(
                              <Feather name="info" size={24} color="black" />
                         )
                    }
               }}/>
               
          </Tabs>
     )
     
}