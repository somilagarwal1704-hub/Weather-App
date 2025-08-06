import { BlurView } from "expo-blur";
import { Cloud, CloudRain, CloudSnow, Sun } from "phosphor-react-native";
import { View,Text, StyleSheet } from "react-native";

function getWeatherIcon(x){
  switch(x){
    case "Clear":return <Sun size={64} color={"lightgrey"}/>
    case "Clouds":return <Cloud size={64} color={"lightgrey"}/>
    case "Rain":return <CloudRain size={64} color={"lightgrey"} /> 
    case "Snow":return <CloudSnow size={64} color={"lightgrey"}/>
    default: return <Cloud size={64} color={"lightgrey"}/>
  }
}
export default function ForecastCard({item}){
  const temp=item.main.temp
  const dateTime=item.dt_txt;
  const arr=dateTime.split(' ');
  const date=arr[0];
  const time=arr[1];
  const reqTime=time.slice(0,time.length-3)
  const Weather=item.weather[0].main
     return(
          <View style={{
            flexDirection:"row",
            overflow:"hidden",
            borderRadius:30,
          }}>
            <BlurView intensity={50} tint="dark" style={style.view}>
                         <Text style={style.text}>{date}</Text>
                         <Text style={style.text}>{reqTime}</Text>
                         {getWeatherIcon(Weather)}
                         <Text style={{...style.text,color:"white"}}>{temp} °C  </Text>
                         <Text style={style.text}>{Weather}</Text>
                         </BlurView>    
          </View>
     )
}
const style=StyleSheet.create({
     text:{
          textAlign:"center",
                           fontSize:22,
                           color:"lightgrey",
                           marginTop:5, 
                           fontWeight:700,

     },
      view:{
                        borderRadius:10,
                         width:130,
                         height:300,
                         marginHorizontal:5,
                         alignItems:"center",
                         gap:5,
                         justifyContent:"center"
      }
})