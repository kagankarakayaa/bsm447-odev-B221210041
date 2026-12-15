# BSM447 Dönem Ödevi · F1 Puan Durumu

## Ödev bilgileri

- **Öğrenci no:** B221210041
- **Konu:** K15 · Formula 1 Puan Durumu (Jolpica F1 API)
- **Varyant:** c · 2024 pilotlar
- **Ek kural:** 1 · Aşağı çekince yenileme
- **Kalıcı veri yöntemi:** AsyncStorage

## Açıklama

React Native ve Expo ile yapılmış, üç ekranlı bir uygulama: Liste, Detay ve Kaydedilenler. Liste ve Kaydedilenler alt sekmelerde (Bottom Tab Navigator), Detay ise Stack Navigator ile bunların üstünde açılır.

- **Liste:** 2024 Formula 1 pilot sıralamasını API'den çeker ve `FlatList` ile gösterir. Üstteki arama kutusu pilot adına göre listeyi süzer (büyük/küçük harfe duyarsız). Her satırda lidere puan farkı yazar, ilk üç sıra altın, gümüş ve bronz rozetle işaretlenir. Liste aşağı çekilince veri yeniden çekilir (ek kural 1).
- **Detay:** Seçilen pilotun sırası, puanı, galibiyet sayısı, uyruğu, takımı ve lidere puan farkı. Kayıt, navigasyon parametresiyle (`route.params`) gelir. Buradaki düğmeyle pilot kaydedilir ya da kaydedilenlerden çıkarılır.
- **Kaydedilenler:** Kaydedilen pilotlar listelenir. Uygulama kapatılıp açılınca kayıtlar yerinde durur.

## Kullanılan teknolojiler

- Expo (JavaScript)
- React Navigation (Bottom Tab + Native Stack)
- AsyncStorage (`@react-native-async-storage/async-storage`)
- Veri kaynağı: [Jolpica F1 API](https://api.jolpi.ca/ergast/f1/2024/driverstandings/)

## Çalıştırma

```bash
npm install
npx expo start
```

QR kodu Expo Go ile okutun.

## Ekran görüntüleri

![Liste](screenshots/liste.png)
![Detay](screenshots/detay.png)
![Kaydedilenler](screenshots/kaydedilenler.png)

## APK

[APK Linki] (https://expo.dev/artifacts/eas/7yvu4I6hMpsFcmUzWE-WPsVBkJQO-M-6SMrP8I4gxac.apk)

## Ekran kaydı

[Ekran kaydını izle](https://www.youtube.com/shorts/zp_d_zYALlQ)