import React, { useState } from 'react';
import {
  View, Text, Image, ScrollView, FlatList, TouchableOpacity,
  ImageBackground, StyleSheet, SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const IMG = {
  cooling: require('../../assets/images/cooling.jpg'),
  house: require('../../assets/images/house.jpg'),
  city: require('../../assets/images/city.jpg'),
  field: require('../../assets/images/field.jpg'),
  mix: require('../../assets/images/mix.jpg'),
  coins: require('../../assets/images/coins.jpg'),
};

const STOCKS = [
  { id: '1', name: 'Millmando', change: '0.523', returns: '15.8% returns in 3 months', img: IMG.mix },
  { id: '2', name: 'Millmando', change: '0.267', returns: '7.5% returns in 9 months', img: IMG.field },
  { id: '3', name: 'Millmando', change: '0.310', returns: '9.1% returns in 6 months', img: IMG.city },
];
const ACTIVE = [
  { id: '1', img: IMG.city },
  { id: '2', img: IMG.house },
];

const Header = ({ title, onSee }) => (
  <View style={s.row}>
    <Text style={s.h2}>{title}</Text>
    <TouchableOpacity style={s.seeAll} onPress={onSee}>
      <Text style={s.seeTxt}>See all ›</Text>
    </TouchableOpacity>
  </View>
);

function Home({ openFeed }) {
  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 100 }}>
      <View style={s.total}>
        <View>
          <Text style={s.badge}>↑ 5.04% aggregated increase</Text>
          <Text style={s.muted}>Total investment</Text>
          <Text style={s.amount}>$4,251.56</Text>
        </View>
        <Image source={IMG.coins} style={{ width: 110, height: 80 }} resizeMode="contain" />
      </View>

      <View style={s.map}>
        <Text style={s.muted}>🗺️ Map of investments</Text>
      </View>

      <Header title="Available Stocks" onSee={openFeed} />
      <FlatList
        horizontal
        data={STOCKS}
        keyExtractor={(i) => i.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={s.card} onPress={openFeed}>
            <Image source={item.img} style={s.cardImg} />
            <View style={s.row}>
              <Text style={s.cardTitle}>{item.name}</Text>
              <Text style={s.pill}>↑ {item.change}</Text>
            </View>
            <Text style={s.small}>{item.returns}</Text>
          </TouchableOpacity>
        )}
      />

      <Header title="Active investments" />
      <FlatList
        horizontal
        data={ACTIVE}
        keyExtractor={(i) => i.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={s.card}>
            <Image source={item.img} style={[s.cardImg, { height: 100 }]} />
          </View>
        )}
      />
    </ScrollView>
  );
}

function Feed({ back }) {
  return (
    <ImageBackground source={IMG.cooling} style={{ flex: 1 }}>
      <View style={s.overlay}>
        <TouchableOpacity style={s.back} onPress={back}>
          <Ionicons name="chevron-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={s.big}>Creating energy hurricanes in the environment.</Text>
      </View>
    </ImageBackground>
  );
}

const TABS = [
  { key: 'home', label: 'Home', icon: 'grid-outline' },
  { key: 'energy', label: 'Energy', icon: 'flash-outline' },
  { key: 'invest', label: 'Invest', icon: 'leaf-outline' },
  { key: 'feed', label: 'Feed', icon: 'newspaper-outline' },
];

export default function App() {
  const [tab, setTab] = useState('home');
  return (
    <View style={s.page}>
      <SafeAreaView style={s.phone}>
        <View style={{ flex: 1 }}>
          {tab === 'feed' ? (
            <Feed back={() => setTab('home')} />
          ) : tab === 'home' || tab === 'invest' ? (
            <Home openFeed={() => setTab('feed')} />
          ) : (
            <View style={s.center}><Text style={s.muted}>{tab} coming soon</Text></View>
          )}
        </View>
        <View style={s.tabs}>
          {TABS.map((t) => (
            <TouchableOpacity key={t.key} style={s.tab} onPress={() => setTab(t.key)}>
              <Ionicons name={t.icon} size={22} color={tab === t.key ? '#fff' : '#888'} />
              <Text style={{ color: tab === t.key ? '#fff' : '#888', fontSize: 11 }}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#000', alignItems: 'center' },
  phone: { flex: 1, width: '100%', maxWidth: 420, backgroundColor: '#161816' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, marginBottom: 10 },
  h2: { color: '#fff', fontSize: 15, fontWeight: '600' },
  seeAll: { backgroundColor: '#262826', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
  seeTxt: { color: '#fff', fontSize: 12 },
  total: { backgroundColor: '#263229', borderRadius: 16, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: { color: '#9fc9a8', fontSize: 10, backgroundColor: '#314037', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, marginBottom: 8 },
  muted: { color: '#aaa', fontSize: 12 },
  amount: { color: '#fff', fontSize: 22, fontWeight: '700', marginTop: 2 },
  map: { height: 130, backgroundColor: '#1d201e', borderRadius: 16, marginTop: 12, alignItems: 'center', justifyContent: 'center' },
  card: { width: 170, backgroundColor: '#1f221f', borderRadius: 16, padding: 8, marginRight: 12 },
  cardImg: { width: '100%', height: 110, borderRadius: 12, marginBottom: 8 },
  cardTitle: { color: '#fff', fontWeight: '600' },
  pill: { color: '#aaa', fontSize: 10, backgroundColor: '#2c2f2c', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  small: { color: '#bbb', fontSize: 11, marginTop: 4 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'space-between', padding: 16, paddingBottom: 40 },
  back: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  big: { color: '#fff', fontSize: 36, fontWeight: '700', lineHeight: 44 },
  tabs: { flexDirection: 'row', backgroundColor: '#1a1c1a', paddingVertical: 10, borderTopWidth: 1, borderTopColor: '#222' },
  tab: { flex: 1, alignItems: 'center', gap: 2 },
});
