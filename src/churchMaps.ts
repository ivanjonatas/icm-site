import type {Church} from './types';

type VerifiedDestination = {
  address: string;
  placeId: string;
};

// Destinos conferidos por rua e numero em 01/12/2026.
const destinations: Record<string, VerifiedDestination> = {
  "alenquer": {
    address: "Av. 25 de Abril 106, 2580-372 Alenquer",
    placeId: "ChIJQ2SW_wHaGA0RyThbIA5N7vs",
  },
  "amadora": {
    address: "R. Duarte Pacheco Pereira, 2E, 2720-212 Amadora",
    placeId: "ChIJPasL2d_MHg0R4pEQHkD6iBc",
  },
  "braga": {
    address: "R. da Quinta de Santa Maria N° 117, 4700-244 Braga",
    placeId: "ChIJfwLwuND-JA0RqFmXntapiv4",
  },
  "caldas-da-rainha": {
    address: "R. Manuel Mafra 22A, 2500-852 Caldas da Rainha",
    placeId: "ChIJH6MtnqizGA0RcZxB3irV_VE",
  },
  "carregado": {
    address: "Praceta João Gonçalves Zarco 50, C/V D, 2580-484 Carregado",
    placeId: "ChIJO-7qYanZGA0R0Oxa2qcpmIU",
  },
  "cartaxo": {
    address: "Rua Dr. Manuel Gomes da Silva 8 A, 2070-096 Cartaxo",
    placeId: "ChIJK7zLVBXpGA0RWb9dkz5ZRgk",
  },
  "coimbra": {
    address: "R. Feitoria dos Linhos 17, 3040-252 Coimbra",
    placeId: "ChIJTx_7Yqn5Ig0RIOw6icUJWs8",
  },
  "cruz-pau-amora": {
    address: "Rua do Minho 4C, R/C, 2845-097 Amora",
    placeId: "ChIJo2_yZhJKGQ0RHWnU8b8KuWY",
  },
  "entroncamento": {
    address: "R. Dom Afonso Henriques 97, 2330-137 Entroncamento",
    placeId: "ChIJ0UylYnpiGA0R52rReHma-zE",
  },
  "estarreja": {
    address: "Rua Dom Manuel I 85, 3860-366 Estarreja",
    placeId: "ChIJMY4iI_idIw0RRVZtal6gyyc",
  },
  "evora": {
    address: "Rua Hermes da Fonseca Vermelho 35, 7005-206 Évora",
    placeId: "ChIJHXusLSrlGQ0RdSWEvzmVUWg",
  },
  "famalicao": {
    address: "Rua Almeida Garrett 2, loja 2, 4760-708 Ribeirão, Famalicão",
    placeId: "ChIJRTQZPQBfJA0RtYtiS2k4SBY",
  },
  "faro": {
    address: "Rua do Alportel 243 loja C, Faro",
    placeId: "ChIJi9YI_8tSBQ0RIVMETKi3xgU",
  },
  "leiria": {
    address: "Avenida Marquês de Pombal 12B, 2410-152 Leiria",
    placeId: "ChIJO14d729zIg0R8p7sl4h2OSw",
  },
  "lisboa": {
    address: "Rua Chaby Pinheiro 8A, 1000-096 Lisboa",
    placeId: "ChIJvwo3_gczGQ0RWfpWG0uEUBE",
  },
  "maanaim-de-portugal": {
    address: "Avenida Casal da Serra 1, 2625-022 Póvoa de Santa Iria",
    placeId: "ChIJc0WK6JQuGQ0Rjbj6L0rIN3o",
  },
  "mafra": {
    address: "Rua Ferreira de Castro 27, 2640-482 Mafra",
    placeId: "ChIJd6Y0otDXHg0Rw-tUa_zp2W4",
  },
  "maia": {
    address: "R. Abel Salazar 370, 4425-005 Águas Santas, Portugal",
    placeId: "ChIJn5Q7eFhhJA0RIWAexh5GN0A",
  },
  "montijo": {
    address: "R. José Joaquim Marques 111, 2870-348 Montijo",
    placeId: "ChIJcR0FaaA5GQ0R-7Zq8H0_dV8",
  },
  "odivelas": {
    address: "Largo Elina Guimarães 5D, 2675-345 Odivelas",
    placeId: "ChIJP13o5VgtGQ0Rn_wILbJP4f8",
  },
  "portimao": {
    address: "Avenida São João de Deus 52, R/C, 8500-651 Portimão",
    placeId: "ChIJeZRj4lUpGw0R_PGLsoFrIZ0",
  },
  "porto": {
    address: "Rua de Contumil 813, 4350-134 Porto",
    placeId: "ChIJtfwkxeplJA0RcXiLodoksQM",
  },
  "queluz": {
    address: "R. Óscar Monteiro Torres 2, 2745-011 Queluz",
    placeId: "ChIJxR5T2bfNHg0RAjrcoGRQTJM",
  },
  "setubal": {
    address: "R. José Pedro da Silva 11 R/C DTO, 2910-575 Setúbal",
    placeId: "ChIJIxkbZxdDGQ0RjNCLRttmdms",
  },
};

function normaliseAddress(value: string): string {
  return value.trim().replace(/\s+/g, ' ').toLocaleLowerCase('pt-PT');
}

export function churchMapsUrl(
  church: Pick<Church, 'id' | 'name' | 'address'>,
  mode: 'place' | 'directions' = 'place'
): string {
  const address = church.address.trim().replace(/\s+/g, ' ');
  const destination = /\bPortugal\b/i.test(address)
    ? address
    : address + ', Portugal';
  const directions = mode === 'directions';
  const url = new URL(
    'https://www.google.com/maps/' + (directions ? 'dir/' : 'search/')
  );

  url.searchParams.set('api', '1');
  url.searchParams.set(directions ? 'destination' : 'query', destination);

  const verified = destinations[church.id];
  if (verified && normaliseAddress(verified.address) === normaliseAddress(address)) {
    url.searchParams.set(
      directions ? 'destination_place_id' : 'query_place_id',
      verified.placeId
    );
  }

  return url.toString();
}
