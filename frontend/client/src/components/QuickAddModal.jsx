import { useState } from 'react';
import { Link } from 'react-router-dom';
import { img } from '../data/catalog';
import { Modal, Price } from './ui';
import { ColorPicker, SizePicker, defaultSize } from './VariantPicker';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function QuickAddModal({ product, onClose }) {
  const { addItem, openDrawer } = useCart();
  const toast = useToast();
  const [color, setColor] = useState(product.colors[0]?.name);
  const [size, setSize] = useState(defaultSize(product.sizes));
  const [error, setError] = useState('');

  const add = () => {
    if (!size) return setError('Selecione um tamanho');
    const added = addItem({ productId: product.id, color, size, qty: 1 });
    if (!added) return toast('Quantidade máxima em estoque já está no carrinho', { type: 'error' });
    onClose();
    openDrawer();
  };

  return (
    <Modal open onClose={onClose} title="Compra rápida" width="max-w-xl">
      <div className="flex gap-4">
        <img src={img(product.images[0], 300)} alt="" className="h-36 w-28 shrink-0 rounded-xl object-cover" />
        <div className="min-w-0">
          <h3 className="font-semibold leading-snug">{product.name}</h3>
          <div className="mt-2">
            <Price price={product.price} listPrice={product.listPrice} />
          </div>
          <Link to={`/produto/${product.id}`} onClick={onClose} className="mt-2 inline-block text-xs font-semibold underline">
            Ver detalhes do produto
          </Link>
        </div>
      </div>
      <div className="mt-6 space-y-5">
        <ColorPicker colors={product.colors} value={color} onChange={setColor} />
        <SizePicker
          sizes={product.sizes}
          value={size}
          error={error}
          onChange={(s) => {
            setSize(s);
            setError('');
          }}
        />
      </div>
      <button onClick={add} className="btn-primary btn-lg mt-6 w-full">
        Adicionar ao carrinho
      </button>
    </Modal>
  );
}
