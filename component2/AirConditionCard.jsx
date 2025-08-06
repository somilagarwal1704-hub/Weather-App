import { BlurView } from "expo-blur"
import { StyleSheet, Text, View } from "react-native"

export default function AirConditionCard({cont}){
  const feelslike=cont.main.feels_like
  const humidity=cont.main.humidity
  const groundlevel=cont.main.grnd_level
  const visibility=cont.visibility
  const pressure=cont.main.pressure
  const wind=cont.main.pressure
  const sealevel=cont.main.sea_level
  const description=cont.weather[0].description
     return(
          <View>
           <BlurView intensity={10} tint="light" style={{
                      height:400,
                      width:"90%",
                      flexDirection:"row",
                      borderRadius:30,
                      
                    }}>
                      <View style={{
                        gap:10,
                        marginTop:60,
                        marginHorizontal:10,
                      }}>
                      <View >
                        <Text style={{...style.text,color:"grey"
                        }}>
                          Feels Like
                        </Text>
                        <Text style={{...style.text,color:"white"}}>
                            {feelslike} °C 
                        </Text>
                      </View>
                      <View>
                        <Text style={{...style.text,color:"grey"
                        }}>
                          Humidity
                        </Text>
                        <Text style={{...style.text,color:"white"}}>
                            {humidity} 
                        </Text>
                      </View>
                      <View>
                        <Text style={{...style.text,color:"grey"
                        }}>
                          Ground Level
                        </Text>
                        <Text style={{...style.text,color:"white"}}>
                            {groundlevel} hpa
                        </Text>
                      </View>
                      <View>
                        <Text style={{...style.text,color:"grey"
                        }}>
                          Visibility
                        </Text>
                        <Text style={{...style.text,color:"white"}}>
                            {visibility} 
                        </Text>
                      </View>
                      </View>
                        <View style={{
                        gap:10,
                        marginTop:60,
                      }}>
                      <View>
                        <Text style={{...style.text,color:"grey"
                        }}>
                          Pressure
                        </Text>
                        <Text style={{...style.text,color:"white"}}>
                            {pressure} hpa
                        </Text>
                      </View>
                      <View>
                        <Text style={{...style.text,color:"grey"
                        }}>
                          Wind
                        </Text>
                        <Text style={{...style.text,color:"white"}}>
                            {wind} m/s
                        </Text>
                      </View>
                      <View>
                        <Text style={{...style.text,color:"grey"
                        }}>
                          Sea Level
                        </Text>
                        <Text style={{...style.text,color:"white"}}>
                            {sealevel} hpa
                        </Text>
                      </View>
                      <View>
                        <Text style={{...style.text,color:"grey"
                        }}>
                          Description
                        </Text>
                        <Text style={{...style.text,color:"white"}}>
                            {description} 
                        </Text>
                      </View>
                      </View>
          
                    </BlurView>
                    </View>
     )
}
const style=StyleSheet.create({
  text:{
    fontSize:22,
    fontWeight:700,
}
})
