import { Alert, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {getCurrentPositionAsync, requestForegroundPermissionsAsync } from "expo-location";
import { Cloud, CloudRain, CloudSnow, GpsFix, MapPin, Sun } from "phosphor-react-native";
import { useEffect, useState } from "react";
import MapView, { Marker } from "react-native-maps";
import { ImageBackground } from "react-native";
import ForecastCard from "../component2/foreCastCard";
import { BlurView } from "expo-blur";
import AirConditionCard from "../component2/AirConditionCard";

const API_KEY="e10fb31745f25e859f5ebc564eee5a52"
function getBackgroundImage(y){
  switch(y){
    case "Clear":return "https://media.istockphoto.com/id/947314334/photo/blue-sky-with-bright-sun.jpg?s=612x612&w=0&k=20&c=XUlLAWDXBLYdTGIl6g_qHQ9IBBw4fBvkVuvL2dmVXQw="
    case "Clouds": return "https://t4.ftcdn.net/jpg/05/13/26/73/360_F_513267391_QEmNGeOFLLqrILTnoq21dReUPp5UsoNr.jpg"
    case "Rain": return "https://img.freepik.com/free-vector/realistic-clouds-with-falling-rain_1017-33597.jpg"
    case "Snow":return "https://as1.ftcdn.net/jpg/01/25/88/86/1000_F_125888672_dXvMzyajKbribAJj2tY2PMDfTnGydx76.jpg"
    default:return "https://images.pexels.com/photos/3783385/pexels-photo-3783385.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
  }
}
function getWeatherIcon(x){
  switch(x){
    case "Clear":return <Sun size={94} color={"white"}/>
    case "Clouds":return <Cloud size={94} color={"white"}/>
    case "Rain":return <CloudRain size={94} color={"lightgrey"} /> 
    case "Snow":return <CloudSnow size={94} color={"lightgrey"}/>
    default: return <Cloud size={94} color={"lightgrey"}/>
  }
}
export default function HomePage() {
  const [currentMapLocation, setCurrentMapLocation] = useState(null);
  const [weatherData,setWeatherData] = useState(null);
  const [foreCastData,setForeCastData]= useState(null);
  const [showMap,setShowMap]=useState(false);

  function getWeatherData(lat,lon){
    const Url=`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    const foreCastUrl=`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`

          fetch(Url).then(function(response){
            response.json().then(function(data){
              setWeatherData(data)
            })
          })
           fetch(foreCastUrl).then(function(response){
            response.json().then(function(data){
              setForeCastData(data)
            })
          })

  }
  function getLocationInfo() {
    requestForegroundPermissionsAsync().then(function(permission){
      if (permission.status == "granted") {
        getCurrentPositionAsync().then(function(location) {
            const lat= location?.coords.latitude;
            const lon= location?.coords.longitude;
            getWeatherData(lat,lon)
          
        });
      } else {
        Alert.alert(
          "Location access denied",
          "Please allow location through your setting app to use this feature"
        );
      }
    });
  }
  useEffect(function(){
    getLocationInfo()
  },[])

  function handleMapPress(event) {
    const coordinate = {
      latitude: event.nativeEvent.coordinate.latitude,
      longitude: event.nativeEvent.coordinate.longitude,
    };
    setCurrentMapLocation(coordinate);
  }
  function handleConfirm(){
    const lat=currentMapLocation.latitude
    const lon=currentMapLocation.longitude
    getWeatherData(lat,lon)
    
    setShowMap(false)
  }
  function closeMap(){
    setShowMap(false)
  }
  function openMap(){
    setShowMap(true)
  }

  return (
    <ScrollView>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 10,
          gap: 10,
        }}
      >
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderRadius: 20,
            borderWidth: 1,
            padding: 5,
            backgroundColor:"black"
          }}
          onPress={getLocationInfo}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: 700,
              color:"white"
            }}
          >
            Current location
          </Text>
          <GpsFix size={32} color={"white"} />
        </TouchableOpacity>
        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderRadius: 20,
            borderWidth: 1,
            padding: 5,
            backgroundColor:"black"
          }}onPress={openMap}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: 700,
              color:"white"
            }}
          >
            Choose on map
          </Text>
          <MapPin size={32} color={"white"} />
        </TouchableOpacity>
      </View>
      <Modal visible={showMap} transparent={true}>
        <View style={{
        margin:"auto",
        width:"93%",
        boxShadow:"0px 0px 10px 10px black"
      }}>
        <TouchableOpacity onPress={closeMap} style={{
          alignItems:"flex-end",
          backgroundColor:"black",
         }}>
            <Text>❌</Text>
          </TouchableOpacity>
        <MapView
          onPress={handleMapPress}
          zoomEnabled={true}
          style={{
            height: 400,
            width:"100%"
          
          }}
        >
          {currentMapLocation && 
            <Marker
              coordinate={{
                latitude: currentMapLocation?.latitude,
                longitude: currentMapLocation?.longitude,
              }}
            />
          }
        </MapView>
        <TouchableOpacity onPress={handleConfirm} style={{
          paddingVertical:10,
          alignItems:"center",
          backgroundColor:"white"
        }}>
          <Text style={{
            color:"blue",
            fontSize:20,
          }}>
            Confirm Location
          </Text>
        </TouchableOpacity>
      </View>
      </Modal>
      {weatherData && <View style={{
        padding:5,
      }}>
        <ImageBackground style={{
          height:700,
          
        }}src={getBackgroundImage(weatherData.weather[0].main)}>
          <Text style={{
            fontSize:52,
            fontWeight:900,
            textAlign:"center",
            color:"white",
            marginVertical:5,
          }}>{weatherData.name}</Text>
          <Text style={{
            fontSize:52,
            fontWeight:900,
            textAlign:"center",
            color:"white",
            marginVertical:5,
          }}>{weatherData.main.temp}°C </Text>
          <View style={{
            justifyContent:"center",
            alignItems:"center",
            fontSize:100,
          }}>
         {getWeatherIcon(weatherData.weather[0].main,"white")}
          </View>
           <Text style={{
            fontSize:42,
            fontWeight:600,
            textAlign:"center",
            color:"white",
            marginVertical:5,
          }}>{weatherData.weather[0].main}</Text>
             <Text style={{
            fontSize:22,
            fontWeight:900,
            marginLeft:15,
            color:"white",
            marginVertical:15,
          }}>TODAY'S FORECAST</Text>
          <ScrollView horizontal={true} >
            <View style={{
            flexDirection:"row",
            }}>
              {
              foreCastData?.list?.map(function(item){
                return <ForecastCard key={item.dt}item={item} />
              })
            }
            </View>
          </ScrollView>
         
          </ImageBackground>
      </View>}

      {weatherData && <View style={{
        padding:5,
      }}>
      <ImageBackground style={{
          height:700,
          
        }}src={getBackgroundImage(weatherData.weather[0].main)}>
          <Text style={{
            fontSize:26,
            margin:20,
            fontWeight:700,
            color:"white"
            
          }}>
            AIR CONDITIONS
          </Text>
          <View style={{
            alignItems:"center",
            margin:"auto",
              height:400,
            width:"90%",
            borderRadius:30,
          }}>
         <AirConditionCard cont={weatherData} />
          </View>
        </ImageBackground>
        </View>
        }
    </ScrollView>
  );
}
