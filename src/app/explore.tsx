import { useMemo, useState } from 'react';
import {
  FlatList,
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Colors, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ListMode = 'ScrollView' | 'FlatList';

const ITEMS = Array.from({ length: 1000 }, (_, index) => ({
  id: String(index + 1),
  title: `List item ${String(index + 1).padStart(4, '0')}`,
  subtitle: `Row ${index + 1} of 1,000`,
}));

const platformCardShadow = Platform.select({
  ios: {
    shadowColor: '#15241c',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  android: { elevation: 5 },
  default: { shadowColor: '#15241c', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.1, shadowRadius: 8 },
});

export default function ExploreScreen() {
  const theme = useTheme();
  const [mode, setMode] = useState<ListMode>('FlatList');
  const [footerAction, setFooterAction] = useState('Ready');
  const data = useMemo(() => ITEMS, []);
  const palette = Colors[theme === Colors.dark ? 'dark' : 'light'];

  const renderRow = ({ item, index }: { item: (typeof ITEMS)[number]; index: number }) => (
    <View style={[styles.listRow, { backgroundColor: palette.backgroundElement }]}>
      <View style={[styles.number, { backgroundColor: palette.accentSoft }]}>
        <Text style={[styles.numberText, { color: palette.accent }]}>{String(index + 1).padStart(2, '0')}</Text>
      </View>
      <View style={styles.rowCopy}>
        <Text style={[styles.rowTitle, { color: palette.text }]}>{item.title}</Text>
        <Text style={[styles.rowSubtitle, { color: palette.textSecondary }]}>{item.subtitle}</Text>
      </View>
      <Text style={[styles.rowArrow, { color: palette.textSecondary }]}>›</Text>
    </View>
  );

  return (
    <View style={[styles.page, { backgroundColor: palette.background }]}>
      <View style={[styles.header, { backgroundColor: palette.background }]}>
        <Text style={[styles.eyebrow, { color: palette.accent }]}>RN PLAYGROUND  /  01</Text>
        <Text style={[styles.title, { color: palette.text }]}>Scroll smarter.</Text>
        <Text style={[styles.description, { color: palette.textSecondary }]}>A 1,000 row list, two rendering strategies, and a Flexbox layout study.</Text>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <View style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <View style={styles.sectionHeading}>
            <View style={styles.sectionTitleGroup}>
              <Text style={[styles.sectionKicker, { color: palette.accent }]}>01 · PERFORMANCE</Text>
              <Text style={[styles.sectionTitle, { color: palette.text }]}>1,000 items</Text>
            </View>
            <View style={[styles.countPill, { backgroundColor: palette.accentSoft }]}>
              <Text style={[styles.countText, { color: palette.accent }]}>1K ROWS</Text>
            </View>
          </View>
          <Text style={[styles.cardDescription, { color: palette.textSecondary }]}>Switch the renderer and scroll the list below. FlatList virtualizes rows; ScrollView mounts all 1,000 at once.</Text>
          <View style={[styles.segment, { backgroundColor: palette.backgroundElement }]}>
            {(['ScrollView', 'FlatList'] as const).map((option) => (
              <Pressable key={option} onPress={() => setMode(option)} style={[styles.segmentOption, mode === option && { backgroundColor: palette.surface, ...platformCardShadow }]}>
                <Text style={[styles.segmentText, { color: mode === option ? palette.text : palette.textSecondary }]}>{option}</Text>
              </Pressable>
            ))}
          </View>
          <View style={[styles.listPreview, { borderColor: palette.border }]}>
            {mode === 'FlatList' ? (
              <FlatList data={data} keyExtractor={(item) => item.id} renderItem={renderRow} initialNumToRender={12} maxToRenderPerBatch={12} windowSize={7} />
            ) : (
              <ScrollView>{data.map((item, index) => <View key={item.id}>{renderRow({ item, index })}</View>)}</ScrollView>
            )}
          </View>
          <Text style={[styles.tip, { color: palette.textSecondary }]}>For a device comparison, enable React Native’s Performance Monitor from the dev menu, then fling each list on the same device.</Text>
        </View>

        <View style={[styles.card, styles.layoutCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.sectionKicker, { color: palette.accent }]}>02 · FLEXBOX STUDY</Text>
          <Text style={[styles.sectionTitle, { color: palette.text, marginTop: 7 }]}>A frame that stays put.</Text>
          <Text style={[styles.cardDescription, { color: palette.textSecondary }]}>Two screens from the reference: the home dashboard and an energy story. Each uses a Flexbox column with a scrolling center and a footer held at the bottom.</Text>
          <View style={styles.screenPair}>
            <View style={[styles.phoneMock, { backgroundColor: '#090F0C', borderColor: palette.border }]}>
              <View style={styles.phoneStatus}><Text style={styles.phoneTiny}>9:41</Text><Text style={styles.phoneTiny}>●  ▰</Text></View>
              <View style={styles.phoneHeader}><Text style={styles.phoneLabel}>◈</Text></View>
              <ScrollView style={styles.phoneScroll} contentContainerStyle={styles.homeMockBody}>
                <View style={styles.investmentTile}><Text style={styles.phoneTiny}>↗ 5.04% aggregated increase</Text><Text style={styles.phoneMuted}>Total investment</Text><Text style={styles.phoneAmount}>$4,251.56</Text></View>
                <View style={styles.mapTile}><Text style={styles.phoneMuted}>Investment map</Text><Text style={styles.mapDots}>·  ·  •   ·  •  ·</Text></View>
                <View style={styles.mockSectionHeading}><Text style={styles.phoneLabel}>Available Stocks</Text><Text style={styles.seePill}>See all ›</Text></View>
                <View style={styles.stockPair}>{[['mix.jpg', 'Millmando'], ['field.jpg', 'Millmando']].map(([image, label], index) => <View key={image} style={styles.stockMock}><ImageBackground source={image === 'mix.jpg' ? require('../../assets/images/mix.jpg') : require('../../assets/images/field.jpg')} style={styles.stockImage} imageStyle={styles.stockImageStyle}><View style={styles.stockTag}><Text style={styles.phoneTiny}>↗ 0.{523 - index * 256}</Text></View></ImageBackground><Text style={styles.stockName}>{label}</Text><Text style={styles.stockSub}>{index ? '7.5% returns in 9 months' : '15.8% returns in 3 months'}</Text></View>)}</View>
                <View style={styles.mockSectionHeading}><Text style={styles.phoneLabel}>Active investments</Text><Text style={styles.seePill}>See all ›</Text></View>
                <View style={styles.activeTile}><Text style={styles.phoneMuted}>Clean energy · 2 projects</Text></View>
              </ScrollView>
              <View style={styles.phoneTabs}>{['⌂', 'ϟ', '♟', '▤'].map((icon, index) => <View key={icon} style={styles.phoneTab}><Text style={[styles.phoneTabIcon, index === 0 && styles.activeTab]}>{icon}</Text><Text style={styles.phoneTiny}>{['Home', 'Energy', 'Invest', 'Feed'][index]}</Text></View>)}</View>
            </View>
            <View style={[styles.phoneMock, styles.storyMock, { borderColor: palette.border }]}>
              <ImageBackground source={require('../../assets/images/cooling.jpg')} style={styles.storyBackground} imageStyle={styles.storyImage}>
                <View style={styles.phoneStatus}><Text style={styles.phoneTiny}>9:41</Text><Text style={styles.phoneTiny}>●  ▰</Text></View>
                <ScrollView style={styles.storyScroll} contentContainerStyle={styles.storyCopy}>
                  <View style={styles.backCircle}><Text style={styles.backChevron}>‹</Text></View>
                  <Text style={styles.storyTitle}>Creating energy hurricanes in the environment.</Text>
                </ScrollView>
                <View style={styles.phoneTabs}>{['⌂', 'ϟ', '♟', '▤'].map((icon, index) => <View key={icon} style={styles.phoneTab}><Text style={styles.phoneTabIcon}>{icon}</Text><Text style={styles.phoneTiny}>{['Home', 'Energy', 'Invest', 'Feed'][index]}</Text></View>)}</View>
              </ImageBackground>
            </View>
          </View>
          <Text style={[styles.codeHint, { color: palette.textSecondary }]}>column · flex: 1 · flexGrow: 1 · flexShrink: 1</Text>
        </View>

        <View style={[styles.card, styles.tokenCard, { backgroundColor: palette.surface, borderColor: palette.border }]}>
          <Text style={[styles.sectionKicker, { color: palette.accent }]}>03 · PLATFORM + TOKENS</Text>
          <Text style={[styles.sectionTitle, { color: palette.text, marginTop: 7 }]}>One card, native depth.</Text>
          <View style={[styles.sampleCard, { backgroundColor: palette.surface, borderColor: palette.border, ...platformCardShadow }]}>
            <View style={[styles.sampleIcon, { backgroundColor: palette.accentSoft }]}><Text style={{ color: palette.accent, fontSize: 20 }}>✦</Text></View>
            <View style={styles.rowCopy}><Text style={[styles.rowTitle, { color: palette.text }]}>Platform-aware card</Text><Text style={[styles.rowSubtitle, { color: palette.textSecondary }]}>{Platform.OS === 'ios' ? 'iOS shadow' : Platform.OS === 'android' ? 'Android elevation' : 'Web shadow fallback'}</Text></View>
          </View>
          <Text style={[styles.tokenCaption, { color: palette.textSecondary }]}>Shared spacing, colors, radius, and typography come from constants/theme.ts.</Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { backgroundColor: palette.surface, borderTopColor: palette.border }]}>
        <View style={styles.footerCopy}><Text style={[styles.footerTitle, { color: palette.text }]}>Layout lab</Text><Text style={[styles.footerStatus, { color: palette.textSecondary }]}>{footerAction} · {mode} selected</Text></View>
        <Pressable onPress={() => setFooterAction('Saved')} style={[styles.footerCta, { backgroundColor: palette.accent }]}><Text style={[styles.footerCtaText, { color: palette.onAccent }]}>Save note</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  header: { paddingHorizontal: Spacing.four, paddingTop: Spacing.four, paddingBottom: Spacing.three, gap: Spacing.one },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1.8 },
  title: { fontSize: 30, lineHeight: 36, fontWeight: '800', letterSpacing: -0.8 },
  description: { fontSize: 13, lineHeight: 19, maxWidth: 380 },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: Spacing.three, paddingBottom: Spacing.four, gap: Spacing.three },
  card: { padding: Spacing.three, borderRadius: 22, borderWidth: 1, gap: Spacing.two },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitleGroup: { gap: 4 },
  sectionKicker: { fontSize: 10, fontWeight: '800', letterSpacing: 1.4 },
  sectionTitle: { fontSize: 20, lineHeight: 25, fontWeight: '700', letterSpacing: -0.35 },
  countPill: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20 },
  countText: { fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  cardDescription: { fontSize: 12, lineHeight: 18 },
  segment: { flexDirection: 'row', padding: 4, borderRadius: 14, gap: 4 },
  segmentOption: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 11 },
  segmentText: { fontSize: 12, fontWeight: '700' },
  listPreview: { height: 285, borderRadius: 14, overflow: 'hidden', borderWidth: 1 },
  listRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 9, gap: 10, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(120,130,125,0.18)' },
  number: { width: 34, height: 34, borderRadius: 11, justifyContent: 'center', alignItems: 'center' },
  numberText: { fontSize: 10, fontWeight: '800' },
  rowCopy: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 12, fontWeight: '700' },
  rowSubtitle: { fontSize: 10 },
  rowArrow: { fontSize: 22, lineHeight: 24 },
  tip: { fontSize: 10, lineHeight: 15 },
  layoutCard: { gap: Spacing.two },
  screenPair: { flexDirection: 'row', gap: 8 },
  phoneMock: { flex: 1, minWidth: 0, height: 360, borderWidth: 1, borderRadius: 17, overflow: 'hidden', flexDirection: 'column' },
  phoneStatus: { height: 24, paddingHorizontal: 9, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  phoneTiny: { color: '#E7ECE8', fontSize: 6, fontWeight: '600' },
  phoneHeader: { height: 25, alignItems: 'flex-end', justifyContent: 'center', paddingHorizontal: 10 },
  phoneLabel: { color: '#F4F6F4', fontSize: 8, fontWeight: '700' },
  phoneMuted: { color: '#ACB5AF', fontSize: 6, marginTop: 3 },
  phoneScroll: { flex: 1, flexShrink: 1 },
  homeMockBody: { paddingHorizontal: 7, paddingBottom: 8, gap: 7 },
  investmentTile: { backgroundColor: '#26372E', borderRadius: 9, padding: 8 },
  phoneAmount: { color: '#FFFFFF', fontSize: 11, fontWeight: '800', marginTop: 2 },
  mapTile: { height: 66, backgroundColor: '#141E19', borderRadius: 9, justifyContent: 'center', alignItems: 'center' },
  mapDots: { color: '#668273', fontSize: 14, marginTop: 7 },
  mockSectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  seePill: { color: '#DDE5DF', backgroundColor: '#27332C', fontSize: 6, paddingHorizontal: 6, paddingVertical: 3, borderRadius: 8 },
  stockPair: { flexDirection: 'row', gap: 5 },
  stockMock: { flex: 1, minWidth: 0, backgroundColor: '#17211B', borderRadius: 8, padding: 4 },
  stockImage: { height: 53, justifyContent: 'flex-end', alignItems: 'flex-end', padding: 3 },
  stockImageStyle: { borderRadius: 5 },
  stockTag: { backgroundColor: '#314238', paddingHorizontal: 4, borderRadius: 5 },
  stockName: { color: '#F4F6F4', fontSize: 7, fontWeight: '700', marginTop: 4 },
  stockSub: { color: '#B6C0B9', fontSize: 5, marginTop: 2 },
  activeTile: { height: 48, justifyContent: 'center', paddingHorizontal: 8, backgroundColor: '#17211B', borderRadius: 8 },
  phoneTabs: { height: 38, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', backgroundColor: '#101713', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#2C3730' },
  phoneTab: { alignItems: 'center', gap: 1 },
  phoneTabIcon: { color: '#9BA69E', fontSize: 11, lineHeight: 13 },
  activeTab: { color: '#F6FAF7' },
  storyMock: { backgroundColor: '#101613' },
  storyBackground: { flex: 1 },
  storyImage: { opacity: 0.85 },
  storyScroll: { flex: 1, flexShrink: 1, backgroundColor: 'rgba(0,0,0,0.18)' },
  storyCopy: { flexGrow: 1, justifyContent: 'space-between', padding: 9, paddingBottom: 13 },
  backCircle: { width: 20, height: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(20,25,20,0.55)', borderRadius: 10 },
  backChevron: { color: 'white', fontSize: 17, lineHeight: 19 },
  storyTitle: { color: '#FFFFFF', fontSize: 20, lineHeight: 24, fontWeight: '800', letterSpacing: -0.4 },
  codeHint: { fontSize: 9, letterSpacing: 0.4 },
  tokenCard: { gap: Spacing.two },
  sampleCard: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderRadius: 16, padding: 13, marginVertical: 4 },
  sampleIcon: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  tokenCaption: { fontSize: 10, lineHeight: 15 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.three, paddingTop: 11, paddingBottom: 12, borderTopWidth: 1, gap: 12 },
  footerCopy: { gap: 3 },
  footerTitle: { fontSize: 12, fontWeight: '800' },
  footerStatus: { fontSize: 10 },
  footerCta: { borderRadius: 12, paddingHorizontal: 17, paddingVertical: 11 },
  footerCtaText: { fontSize: 11, fontWeight: '800' },
});
