/** Un fragmento de texto con los estilos que el navegador le ha calculado. */
export interface Segment {
  text: string;
  fontFamily: string;
  /** Pila completa de fuentes, tal cual la calcula el navegador (para el CSS). */
  fontStack: string;
  fontSize: string;
  fontWeight: string;
  fontStyle: string;
  textDecoration: string;
  color: string | null;
  backgroundColor: string | null;
  textAlign: string;
}
