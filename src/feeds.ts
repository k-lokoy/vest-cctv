import type { Feed, FeedSource } from "./components/Feeds/types";

type FeedSources = {
  bt: FeedSource;
  vestnytt: FeedSource;
  vegvesen: FeedSource;
  askoyvaeringen: FeedSource;
}

export const feedSources: FeedSources = {
  bt: {
    id: 'bt',
    name: 'Bergens Tidende',
    url: 'https://www.bt.no/emne/webkamera'
  },
  vestnytt: {
    id: 'vestnytt',
    name: 'Vestnytt',
    url: 'https://www.vestnytt.no/nyheter/i/Ooylk3/vestnytt-sine-trafikkamera-langs-rv-555'
  },
  vegvesen: {
    id: 'vegvesen',
    name: 'Statens vegvesen',
    url: 'https://www.vegvesen.no/trafikk/hvaskjer?&showTfl=1&layers=ctv_hlk&lat=60.35263&lng=5.33032&zoom=9.53'
  },
  askoyvaeringen: {
    id: 'askoyvaeringen',
    name: 'Askøyværingen',
    url: 'https://www.av-avis.no/nyheter/i/yEj5xg/trafikken-direkte'
  }
}

export const feeds: Feed[] = [
    {
    id: 'straumsundet',
    title: 'Straumsundet',
    municipality: 'Øygarden',
    type: 'Bro',
    src: 'https://svplive-lh.akamaized.net/hls/live/msl5/20001087/vnytt_mLTCtDZlSUPVAuUqmIliz/source.m3u8',
    source: feedSources.vestnytt,
  },
  {
    id: 'sartorparken',
    title: 'Sartorparken',
    municipality: 'Øygarden',
    type: 'Parkering',
    src: 'https://svplive-lh.akamaized.net/hls/live/msl5/20001086/vnytt_qSIcaRpL0KZVyWQs6G9CW/source.m3u8',
    source: feedSources.vestnytt,
  },
  {
    id: 'straume',
    title: 'Straume',
    longTitle: 'Straume (ved OBS)',
    municipality: 'Øygarden',
    type: 'Rundkjøring',
    src: 'https://svplive-lh.akamaized.net/hls/live/msl5/20001085/vnytt_qy2WDmHr5pgQxjMuWTbDy/source.m3u8',
    source: feedSources.vestnytt,
  },
  {
    id: 'sotrabrua-ost',
    title: 'Sotrabrua Øst',
    longTitle: 'Sotrabrua (retning Sotra)',
    municipality: 'Bergen',
    type: 'Bro',
    src: 'https://svplive-lh.akamaized.net/hls/live/msl5/20001088/vnytt_0K3lxIhudMtz1yAfOAnk0/source.m3u8',
    source: feedSources.vestnytt,
  },
  {
    id: 'sotrabrua-vest',
    title: 'Sotrabrua Vest',
    longTitle: 'Sotrabrua (retning Bergen)',
    municipality: 'Øygarden',
    type: 'Bro',
    src: 'https://kamera.vegvesen.no/public/1229038_2/manifest.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'janaflaten',
    title: 'Janaflaten',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://svplive-lh.akamaized.net/hls/live/msl5/20001088/vnytt_Nhm66VX22NbQJ59NqYyr9/source.m3u8',
    source: feedSources.vestnytt,
  },
  {
    id: 'e16-indre-arna',
    title: 'Indre Arna',
    longTitle: 'E16 Indre Arna',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229030_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'nygardstangen',
    title: 'Nygårdstangen',
    municipality: 'Bergen',
    type: 'Bro',
    src: 'https://stream1.vossaskyen.no/bt/Nygardstangen.stream/playlist.m3u8',
    source: feedSources.bt,
  },
  {
    id: 'danmarksplass',
    title: 'Danmarksplass',
    municipality: 'Bergen',
    type: 'Kryss',
    src: 'https://stream1.vossaskyen.no/bt/Danmarksplass.stream/playlist.m3u8',
    source: feedSources.bt,
  },
  {
    id: 'aasanevegen',
    title: 'Åsanevegen',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://stream1.vossaskyen.no/bt/Aasanevegen.stream/playlist.m3u8',
    source: feedSources.bt,
  },
  {
    id: 'puddefjordsbroen',
    title: 'Puddefjordsbroen',
    municipality: 'Bergen',
    type: 'Bro',
    src: 'https://stream1.vossaskyen.no/bt/Puddefjordsbroen.stream/playlist.m3u8',
    source: feedSources.bt,
  },
  {
    id: 'fanavegen',
    title: 'Fanavegen',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://stream1.vossaskyen.no/bt/Fanaveien.stream/playlist.m3u8',
    source: feedSources.bt,
  },
  {
    id: 'bildoy',
    title: 'Bildøy',
    municipality: 'Øygarden',
    type: 'Vei',
    src: 'https://svplive-lh.akamaized.net/hls/live/msl5/20001085/vnytt_c25x3aHGCCyXjA5YsgM1z/source.m3u8',
    source: feedSources.vestnytt,
  },
  {
    id: 'fv561-knappskog',
    title: 'Knappskog',
    longTitle: 'Knappskog (retning Kolltveit)',
    municipality: 'Øygarden',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/3001079_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'e39-fjosangerveien-bkk',
    title: 'Fjøsangerveien v/BKK',
    longTitle: 'E39 Fjøsangerveien v/BKK',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/3000061_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'e39-fjosangerveien',
    title: 'Fjøsangerveien',
    longTitle: 'E39 Fjøsangerveien',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229029_2/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'vaagbotn-e39',
    title: 'Vågbotn (retning Bergen)',
    longTitle: 'E39 Vågbotn (retning Bergen)',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229013_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'stusshamn',
    title: 'Stusshamn',
    municipality: 'Askøy',
    type: 'Rundkjøring',
    src: 'https://svplive-lh.akamaized.net/hls/live/msl5/20001089/avavis_qArI4NNhDh0EqZgMVxUDO/source.m3u8',
    source: feedSources.askoyvaeringen,
  },
  {
    id: 'kleppesto-retning-holmedalen',
    title: 'Kleppestø',
    longTitle: 'Kleppestø (retning Holmedalen)',
    municipality: 'Askøy',
    type: 'Vei',
    src: 'https://svplive-lh.akamaized.net/hls/live/msl5/20001088/avavis_mpoykibCSTTtTvs0dargy/source.m3u8',
    source: feedSources.askoyvaeringen,
  },
  {
    id: 'storavatn-1',
    title: 'Storavatnet (retning Bergen)',
    municipality: 'Bergen',
    type: 'Rundkjøring',
    src: 'https://kamera.vegvesen.no/public/3001168_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'storavatn-2',
    title: 'Storavatnet (retning Askøy)',
    municipality: 'Bergen',
    type: 'Rundkjøring',
    src: 'https://kamera.vegvesen.no/public/3001168_2/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'haukeland',
    title: 'Haukeland',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229050_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'trengereid-2',
    title: 'Trengereid (retning Voss)',
    municipality: 'Bergen',
    type: 'Rundkjøring',
    src: 'https://kamera.vegvesen.no/public/3000806_2/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'trengereid-1',
    title: 'Trengereid (retning Bergen)',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/3000806_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'lagunen-1',
    title: 'Lagunen (retning Flesland)',
    longTitle: 'RV580 Lagunen (retning Flesland)',
    municipality: 'Bergen',
    type: 'Rundkjøring',
    src: 'https://kamera.vegvesen.no/public/1229009_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'lagunen-2',
    title: 'Lagunen (retning sentrum)',
    longTitle: 'RV580 Lagunen (retning sentrum)',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229009_2/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'vaagbotn-2',
    title: 'Vågbotn (retning Arna)',
    longTitle: 'E39 Vågbotn (retning Arna)',
    municipality: 'Bergen',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229013_2/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'askoybroen',
    title: 'Askøybroen',
    longTitle: 'Askøybroen (retning Askøy)',
    municipality: 'Askøy',
    type: 'Bro',
    src: 'https://kamera.vegvesen.no/public/3001098_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'holsbru',
    title: 'Holsbru',
    type: 'Vei',
    municipality: 'Suldal',
    src: 'https://kamera.vegvesen.no/public/3000662_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen,
  },
  {
    id: 'osteroybrua',
    title: 'Osterøybrua',
    longTitle: 'Osterøybrua (retning E16)',
    type: 'Bro',
    municipality: 'Bergen',
    src: 'https://kamera.vegvesen.no/public/3001083_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'tylden',
    title: 'Tylden',
    type: 'Kryss',
    municipality: 'Sogndal',
    src: 'https://kamera.vegvesen.no/public/3000164_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'mannheller-fergekai',
    title: 'Mannheller fergekai',
    municipality: 'Sogndal',
    type: 'Rundkjøring',
    src: 'https://kamera.vegvesen.no/public/1429028_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'kaupanger',
    title: 'Kaupanger (retning Sogndal)',
    municipality: 'Sogndal',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1429034_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'kaupanger-2',
    title: 'Kaupanger (retning Mannheller)',
    municipality: 'Sogndal',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1429034_2/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'maloybrua',
    title: 'Måløybrua',
    municipality: 'Kinn',
    type: 'Bro',
    src: 'https://kamera.vegvesen.no/public/3000064_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'latefoss',
    title: 'Låtefoss',
    municipality: 'Ullensvang',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229002_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'seljestad',
    title: 'Seljestad v/Løyning',
    municipality: 'Ullensvang',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229048_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'seljestad-2',
    title: 'Seljestad v/Kontrollstasjon',
    municipality: 'Ullensvang',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229023_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'haratunnelen',
    title: 'Håratunnelen (retning Haugesund)',
    municipality: 'Ullensvang',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229024_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'romarheimsdalen',
    title: 'Romarheimsdalen',
    longTitle: 'E39 Romarheimsdalen',
    municipality: 'Alver',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1229020_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'forde-1',
    title: 'Førde v/Hafstad',
    longTitle: 'E39 Førde ved Hafstad',
    municipality: 'Førde',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1429024_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'forde-2',
    title: 'Førde v/Brulandsvegen',
    longTitle: 'E39 Førde ved Brulandsvegen',
    municipality: 'Førde',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/1429025_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  },
  {
    id: 'naeroydalen',
    title: 'Nærøydalen',
    municipality: 'Aurland',
    type: 'Vei',
    src: 'https://kamera.vegvesen.no/public/3000005_1/hls_1_stream_1_orig.m3u8',
    source: feedSources.vegvesen
  }
]

feeds.sort((a, b) => a.title.localeCompare(b.title, 'no'));