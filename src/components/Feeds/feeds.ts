import type { Feed, FeedSource } from "./types";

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
    title: 'Vågbotn',
    longTitle: 'E39 Vågbotn',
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
  }
]

feeds.sort((a, b) => a.title.localeCompare(b.title, 'no'));