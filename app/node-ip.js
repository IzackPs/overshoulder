// Validação do NODE_IP, o IP que o LiveKit anuncia aos navegadores. Como no LiveKit, aceita um
// IPv4, um IPv6 ou os dois separados por vírgula ("ipv4,ipv6"), em qualquer ordem, um de cada.
import net from 'node:net';

export const validNodeIp = (value) => {
  if (typeof value !== 'string') return false;
  const parts = value.split(',').map((part) => part.trim());
  if (parts.length > 2 || parts.some((part) => !net.isIP(part))) return false;
  return parts.length === 1 || net.isIP(parts[0]) !== net.isIP(parts[1]);
};
