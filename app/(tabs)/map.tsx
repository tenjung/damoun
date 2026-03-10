import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Skeleton } from '../../components/ui/Skeleton';
import { Ionicons } from '@expo/vector-icons';
import { NaverMapView } from '@mj-studio/react-native-naver-map';

const { height } = Dimensions.get('window');

export default function MapScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.container}>
        {/* Map area */}
        <View style={styles.mapArea}>
          {loading ? (
            <Skeleton width="100%" height="100%" />
          ) : (
            <NaverMapView
              style={StyleSheet.absoluteFill}
              mapType="Basic"
              initialCamera={{
                latitude: 37.4979,
                longitude: 127.0276,
                zoom: 14,
              }}
              isShowCompass={false}
              isShowScaleBar={false}
              isShowZoomControls={false}
              isShowLocationButton={false}
            />
          )}

          {/* Search Header Overlay */}
          <View style={[styles.headerOverlay, loading && styles.hidden]}>
            <View style={styles.searchBar}>
              <Ionicons name="search" size={20} color="#888" />
              <Text style={styles.searchText}>내 주변 핫플레이스 검색</Text>
            </View>
          </View>
        </View>

        {/* Bottom Panel */}
        <View style={styles.bottomPanel}>
          <View style={styles.panelHandle} />
          <Text style={styles.panelTitle}>주변 캠페인</Text>
          <ScrollView showsVerticalScrollIndicator={false}>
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
                      <Image source={{ uri: `https://picsum.photos/seed/map${item}/200/200` }} style={styles.listImage} />
                    </View>
                    <View style={styles.listTextContainer}>
                      <Text style={styles.categoryText}>강남 파스타 라운지</Text>
                      <Text style={styles.listTitle} numberOfLines={2}>
                        시그니처 트러플 파스타 2인 식사권
                      </Text>
                      <Text style={styles.distanceText}>1.2km • 2명 신청중</Text>
                    </View>
                  </>
                )}
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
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
    backgroundColor: '#F8F9FA',
  },
  mapArea: {
    flex: 1,
    position: 'relative',
  },
  headerOverlay: {
    position: 'absolute',
    top: 16,
    left: 20,
    right: 20,
    flexDirection: 'row',
  },
  searchBar: {
    flex: 1,
    backgroundColor: '#ffffff',
    height: 48,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 4,
  },
  searchText: {
    marginLeft: 8,
    fontSize: 15,
    color: '#888',
  },
  hidden: {
    opacity: 0,
  },
  bottomPanel: {
    height: height * 0.45,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: -4 },
    shadowRadius: 10,
    elevation: 10,
  },
  panelHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  panelTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 16,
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
  categoryText: {
    fontSize: 12,
    color: '#005bea',
    fontWeight: '600',
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111',
    marginTop: 4,
    lineHeight: 20,
  },
  distanceText: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
  },
  mt4: {
    marginTop: 4,
  },
});
