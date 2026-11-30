// 정원지도 위치 링크를 만드는 곳은 여기 한 군데다. 매거진그린 /garden-map 페이지의 iframe 은
// 쿼리를 넘기지 않아 지도 앱 주소로 바로 연결한다. 지도 서브도메인이나 앱 주소가 정해지면 이 값만 바꾼다.
// utm 값은 지도에서 접수된 견적이 "아카이브를 거쳐 온 것"임을 알아보게 하는 출처 표시다.
// utm_medium 으로 어디서 눌렀는지(상세 페이지 / 목록 카드)를 구분한다.
const MAP_APP_URL = 'https://garden-map-app.vercel.app';

export type MapLinkPlace = 'detail' | 'list';

/** 지도가 그 자리에 핀을 세우고 이름표를 붙이는 데 쓰는 값. */
export interface MapLinkSpot {
  /** 프로젝트 식별자. 지도가 이 값으로 아카이브 목록에서 설명 카드 자료를 찾는다. */
  slug?: string;
  lat: number;
  lng: number;
  title: string;
  location: string;
  locationNote?: string;
  mapLevel?: number;
}

export function buildMapLink(spot: MapLinkSpot, place: MapLinkPlace = 'detail'): string {
  const q = new URLSearchParams({
    lat: String(spot.lat),
    lng: String(spot.lng),
    utm_source: 'projects',
    utm_medium: place,
    utm_campaign: 'see-on-map',
  });
  // 이름·지역·확대 단계·식별자는 # 뒤에 싣는다(서버로 가지 않는다). 이 값을 모르는 지도 앱은 무시하고 좌표로만 연다.
  const label = new URLSearchParams({
    name: spot.title,
    addr: spot.locationNote ? `대략적인 위치 · ${spot.location}` : spot.location,
  });
  if (spot.mapLevel) label.set('z', String(spot.mapLevel));
  // 카드의 사진·소개는 주소에 싣지 않는다. 식별자만 보내고 내용은 지도가 아카이브에서 직접 받아 간다.
  if (spot.slug) label.set('p', spot.slug);
  return `${MAP_APP_URL}/?${q.toString()}#${label.toString()}`;
}
