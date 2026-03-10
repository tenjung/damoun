import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Skeleton } from '../../components/ui/Skeleton';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>다모은</Text>
          <View style={styles.headerIcons}>
            <Ionicons name="search-outline" size={24} color="#111" style={styles.iconSpaced} />
            <Ionicons name="notifications-outline" size={24} color="#111" />
          </View>
        </View>

        {/* Hot Trending Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hot Trending</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
            {[1, 2, 3].map((item) => (
              <View key={item} style={styles.card}>
                {loading ? (
                  <>
                    <Skeleton height={140} width={width * 0.6} borderRadius={12} />
                    <Skeleton height={16} width={width * 0.4} style={styles.mt8} />
                    <Skeleton height={20} width={width * 0.5} style={styles.mt4} />
                  </>
                ) : (
                  <>
                    <View style={styles.imagePlaceholder}>
                      <Image source={{ uri: `https://picsum.photos/seed/hot${item}/400/300` }} style={styles.cardImage} />
                    </View>
                    <Text style={styles.categoryText}>강남 • 스테이크하우스</Text>
                    <Text style={styles.cardTitle} numberOfLines={1}>프리미엄 티본 스테이크 2인 세트</Text>
                  </>
                )}
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Membership Promo */}
        <View style={styles.promoBox}>
          {loading ? (
            <Skeleton height={80} width="100%" borderRadius={12} />
          ) : (
            <View style={styles.promoContent}>
              <View>
                <Text style={styles.promoBadge}>프리미엄 혜택</Text>
                <Text style={styles.promoTitle}>인플루언서 멤버십 가입하기</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#005bea" />
            </View>
          )}
        </View>

        {/* Urgent Campaigns Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Urgent Campaigns</Text>
          {[1, 2, 3].map((item) => (
            <View key={item} style={styles.listItem}>
              {loading ? (
                <>
                  <Skeleton width={80} height={80} borderRadius={8} />
                  <View style={styles.listTextContainer}>
                    <Skeleton height={14} width="40%" />
                    <Skeleton height={18} width="80%" style={styles.mt4} />
                  </View>
                </>
              ) : (
                <>
                  <View style={styles.listImagePlaceholder}>
                    <Image source={{ uri: `https://picsum.photos/seed/urgent${item}/200/200` }} style={styles.listImage} />
                  </View>
                  <View style={styles.listTextContainer}>
                    <Text style={styles.categoryText}>방문형 체험단</Text>
                    <Text style={styles.listTitle} numberOfLines={2}>
                      {item === 1 ? '최신형 무선 노이즈캔슬링 헤드폰 3세대' : 
                       item === 2 ? '성수동 핫플레이스 비건 브런치 시식권' : '청담동 프리미엄 헤어 메이크업 1회권'}
                    </Text>
                  </View>
                </>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  logo: {
    fontSize: 24,
    fontWeight: '800',
    color: '#005bea',
    letterSpacing: -0.5,
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconSpaced: {
    marginRight: 16,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
    marginBottom: 16,
  },
  horizontalScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  card: {
    width: width * 0.6,
    marginRight: 16,
  },
  imagePlaceholder: {
    width: '100%',
    height: 140,
    backgroundColor: '#F2F4F8',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    fontWeight: '500',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
    marginTop: 4,
  },
  promoBox: {
    marginHorizontal: 20,
    marginTop: 32,
  },
  promoContent: {
    backgroundColor: '#E6EFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  promoBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#005bea',
    marginBottom: 4,
  },
  promoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'center',
  },
  listImagePlaceholder: {
    width: 80,
    height: 80,
    backgroundColor: '#F2F4F8',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  listTextContainer: {
    flex: 1,
    marginLeft: 16,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111',
    marginTop: 4,
    lineHeight: 20,
  },
  mt4: {
    marginTop: 4,
  },
  mt8: {
    marginTop: 8,
  },
});
