# E-Wallet

[English](README.md)

E-Wallet é um app Android de finanças pessoais. Organize carteiras, acompanhe os gastos e registre uma despesa por foto ou por voz.

![Apresentação, painel e agenda do E-Wallet](docs/imagens/ewallet-telas.png)

## O que dá para fazer

- Criar carteiras físicas, contas bancárias, cartões de crédito e carteiras digitais.
- Registrar receitas, despesas e transferências, pesquisar o extrato e ocultar os valores no painel.
- Agendar contas e recebimentos, repetir vencimentos mensalmente e dividir compras em até 60 parcelas. O saldo é atualizado quando você registra cada pagamento ou recebimento.
- Acompanhar gastos por categoria, comparar receitas e despesas de seis meses, definir orçamentos e acompanhar metas.
- Importar extratos CSV em reais, exportar movimentações e salvar ou restaurar um backup JSON.
- Personalizar a tela inicial com seu nome e a prioridade escolhida na apresentação.

## Idioma

O E-Wallet acompanha o idioma do aparelho em português do Brasil, inglês e espanhol. Quando o idioma do aparelho ainda não tem tradução, o app abre em inglês. Para alterar essa preferência, abra **Configurações → Idioma** e escolha um idioma ou **Idioma do aparelho**. Datas e valores são exibidos de acordo com o idioma selecionado. Os saldos são registrados em reais (BRL).

## Foto e voz

![Exemplos da revisão de lançamentos por comprovante e por ditado](docs/imagens/ewallet-foto-e-voz.png)

Toque em **Pelo comprovante** para fotografar um recibo ou abrir uma imagem. O reconhecimento de texto acontece no dispositivo. Confira o valor, a data e a carteira antes de salvar.

Toque em **Ditar lançamento** e fale uma frase como “Gastei vinte e cinco reais no mercado”. O ditado usa o serviço de voz configurado no Android. O funcionamento offline depende da configuração e do serviço de voz do aparelho.

As imagens mostram a edição pública com movimentações de demonstração e exemplos fictícios de captura.

## Instalar e compilar

A edição pública usa o identificador `br.com.ewallet.community` e requer Android 8.0 (API 26) ou posterior com WebView atualizado. Baixe o APK assinado em [Releases](https://github.com/Wawrzenieck/e-wallet/releases/latest).

Abra a pasta do projeto no Android Studio com o SDK 35 e o JDK 17 ou superior. Para compilar pelo terminal, use o Gradle Wrapper incluído.

```sh
./gradlew assembleDebug
```

No Windows, use `.\gradlew.bat assembleDebug`. O APK de desenvolvimento fica em `build/outputs/apk/debug/`. Para distribuir atualizações do APK público, mantenha o identificador e a chave de assinatura usados na primeira versão.

## Dados e privacidade

O espaço pessoal começa sem carteiras. Nome, lançamentos, agendamentos e preferências ficam no dispositivo. O app não pede senhas de bancos. Backups e extratos contêm os dados exportados e devem ser guardados em um local de confiança.
