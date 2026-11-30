import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { Despesa } from '../types/Despesa';

interface Props { despesas: Despesa[]; }

const cores: Record<string, string> = {
  Alimentação: '#E99A3C', Transporte: '#4B8BD8', Moradia: '#7C65C8',
  Lazer: '#D76D9B', Saúde: '#43A58A', Educação: '#D5B83F', Outros: '#82918A',
};
const paleta = ['#E99A3C', '#4B8BD8', '#7C65C8', '#D76D9B', '#43A58A', '#D5B83F', '#82918A'];

function moeda(valor: number) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
function ponto(cx: number, cy: number, raio: number, angulo: number) {
  const rad = ((angulo - 90) * Math.PI) / 180;
  return { x: cx + raio * Math.cos(rad), y: cy + raio * Math.sin(rad) };
}
function fatia(inicio: number, fim: number, raio: number) {
  const centro = 120;
  const a = ponto(centro, centro, raio, inicio);
  const b = ponto(centro, centro, raio, fim);
  const grande = fim - inicio > 180 ? 1 : 0;
  return `M ${centro} ${centro} L ${a.x} ${a.y} A ${raio} ${raio} 0 ${grande} 1 ${b.x} ${b.y} Z`;
}

export default function GraficoCategorias({ despesas }: Props) {
  const dados = useMemo(() => {
    const totais: Record<string, number> = {};
    despesas.forEach(({ categoria, valor }) => {
      totais[categoria] = (totais[categoria] ?? 0) + valor;
    });
    return Object.entries(totais)
      .map(([categoria, valor]) => ({ categoria, valor }))
      .filter((item) => item.valor > 0)
      .sort((a, b) => b.valor - a.valor);
  }, [despesas]);

  const total = dados.reduce((soma, item) => soma + item.valor, 0);
  let anguloAtual = 0;

  return (
    <View style={styles.cartao}>
      <Text style={styles.titulo}>Despesas por categoria</Text>
      <Text style={styles.subtitulo}>Distribuição dos gastos registrados</Text>
      {dados.length === 0 ? (
        <Text style={styles.vazio}>Cadastre uma despesa para visualizar o gráfico.</Text>
      ) : (
        <>
          <View style={styles.grafico}>
            <Svg width={240} height={240} viewBox="0 0 240 240">
              {dados.length === 1 ? (
                <Circle cx="120" cy="120" r="104" fill={cores[dados[0].categoria] ?? paleta[0]} />
              ) : dados.map((item, indice) => {
                const inicio = anguloAtual;
                const fim = inicio + (item.valor / total) * 360;
                anguloAtual = fim;
                return <Path key={item.categoria} d={fatia(inicio, fim, 104)} fill={cores[item.categoria] ?? paleta[indice % paleta.length]} />;
              })}
              <Circle cx="120" cy="120" r="58" fill="#FFFFFF" />
            </Svg>
            <View style={styles.centro} pointerEvents="none">
              <Text style={styles.rotuloCentro}>TOTAL</Text>
              <Text style={styles.totalCentro}>{moeda(total)}</Text>
            </View>
          </View>
          {dados.map((item, indice) => {
            const percentual = (item.valor / total) * 100;
            return (
              <View key={item.categoria} style={styles.linha}>
                <View style={styles.categoria}>
                  <View style={[styles.marcador, { backgroundColor: cores[item.categoria] ?? paleta[indice % paleta.length] }]} />
                  <Text style={styles.nome} numberOfLines={1}>{item.categoria}</Text>
                </View>
                <View style={styles.valores}>
                  <Text style={styles.valor}>{moeda(item.valor)}</Text>
                  <Text style={styles.percentual}>{percentual.toFixed(1).replace('.', ',')}%</Text>
                </View>
              </View>
            );
          })}
          <View style={styles.divisor} />
          <View style={styles.linhaTotal}>
            <Text style={styles.rotuloTotal}>Total por categoria</Text>
            <Text style={styles.total}>{moeda(total)}</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 17, marginTop: 18, borderWidth: 1, borderColor: '#E6ECE8' },
  titulo: { color: '#1D342B', fontSize: 18, fontWeight: '800' },
  subtitulo: { color: '#819087', fontSize: 12, marginTop: 4, marginBottom: 10 },
  grafico: { alignItems: 'center', justifyContent: 'center', alignSelf: 'center', width: 240, height: 240, marginBottom: 14 },
  centro: { position: 'absolute', width: 116, alignItems: 'center' },
  rotuloCentro: { color: '#819087', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
  totalCentro: { color: '#1D342B', fontSize: 14, fontWeight: '800', marginTop: 4 },
  linha: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  categoria: { flex: 1, flexDirection: 'row', alignItems: 'center', marginRight: 8 },
  marcador: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  nome: { color: '#40554A', fontSize: 13, flexShrink: 1 },
  valores: { alignItems: 'flex-end' },
  valor: { color: '#263A2F', fontSize: 13, fontWeight: '700' },
  percentual: { color: '#819087', fontSize: 11, marginTop: 2 },
  divisor: { height: 1, backgroundColor: '#E6ECE8', marginVertical: 4 },
  linhaTotal: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rotuloTotal: { color: '#40554A', fontSize: 13, fontWeight: '700' },
  total: { color: '#236344', fontSize: 16, fontWeight: '900' },
  vazio: { color: '#77867D', fontSize: 13, textAlign: 'center', paddingVertical: 20 },
});
