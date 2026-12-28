# Simon: MER (proposta v2)

Escopo: cadastro de ONGs, busca de ONGs perto e apadrinhamento.

```mermaid
erDiagram
    USER ||--o{ SESSION : "entra com"
    USER |o--o| ONG : administra
    ONG ||--o{ ANIMAL : cadastra
    USER ||--o{ SPONSORSHIP : apadrinha
    ONG ||--o{ SPONSORSHIP : recebe
    ANIMAL |o--o{ SPONSORSHIP : "padrinho simbólico"
    SPONSORSHIP ||--o{ PAYMENT : gera

    USER {
        ObjectId _id PK
        string name
        string email UK
        string passwordHash "hash da chave derivada no navegador"
        string role "donor, ong, admin"
        date createdAt
    }
    SESSION {
        ObjectId _id PK
        string tokenHash UK
        ObjectId userId FK
        date expiresAt
    }
    ONG {
        ObjectId _id PK
        ObjectId ownerId FK "vazio em ONG indexada, sem conta"
        string legalName "opcional, preenchida na aprovação"
        string tradeName
        string cnpj UK "vazio só em ONG indexada que não informa"
        string description
        string logoUrl "opcional"
        string photoUrl "opcional, capa do perfil"
        string whatsapp "opcional"
        int since "opcional, ano de início"
        string visitInfo "opcional, dias e horários"
        string[] helpWays "opcional, formas de ajudar"
        string website "opcional"
        string instagram "opcional, nome do perfil"
        object address "cidade e uf; bairro, cep, rua e numero opcionais"
        object location "GeoJSON Point [lng, lat]"
        string status "pending, approved, rejected"
        object paymentAccount "provedor, id externo, status"
        date createdAt
    }
    ANIMAL {
        ObjectId _id PK
        ObjectId ongId FK
        string name
        string species "dog, cat, other"
        string sex
        date birthDate "opcional"
        string description
        array photos
        boolean available
    }
    SPONSORSHIP {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId ongId FK
        ObjectId animalId FK "opcional, só figurativo"
        int amountCents
        string frequency "once, monthly"
        string status "pending, active, completed, cancelled"
        string providerSubscriptionId "só mensal"
        date createdAt
        date cancelledAt
    }
    PAYMENT {
        ObjectId _id PK
        ObjectId sponsorshipId FK
        string providerPaymentId UK
        int amountCents
        int platformFeeCents
        string status "pending, approved, refused, refunded"
        date paidAt
    }
```

## Coleções e índices

`address`, `location`, `paymentAccount` e `photos` ficam embutidos no documento. As demais entidades são coleções próprias.

| Coleção | Índice |
|---|---|
| users | `email` único |
| sessions | `tokenHash` único, `expiresAt` TTL |
| ongs | `cnpj` único (só quando preenchido), `location` 2dsphere, `ownerId` |
| animals | `ongId` + `available` |
| sponsorships | `userId` + `status`, `ongId` |
| payments | `providerPaymentId` único, `sponsorshipId` |

## Regras

- O status de pagamento só muda pelo webhook do provedor, nunca pelo navegador.
- Dados de cartão não são armazenados.
- Só ONGs `approved` aparecem na busca.
- Toda ONG precisa de cidade e ponto no mapa. O bairro só pode faltar em ONG indexada: aí o ponto é o centro da cidade e a distância não aparece.
- Todo apadrinhamento é uma doação à ONG. O `animalId` é figurativo: não há saldo, meta ou ranking por animal.
- Se houver `animalId`, o animal precisa pertencer à `ongId`.
- A tela de pagamento informa que o valor vai para a ONG, não para o animal, e qual é a taxa da plataforma.
- Se o animal for adotado ou sair, o apadrinhamento continua com a ONG e o doador é avisado.
- Valores em centavos (inteiro).
- Credenciais do provedor de pagamento, se forem necessárias para o repasse, ficam criptografadas e fora das respostas da API.

## O que saiu do modelo antigo

`reports`, `user_bank_data`, `ong_bank_data`, adoção e `animals_types` (virou o campo `species`).
