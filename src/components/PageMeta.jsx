import { useEffect } from 'react';
import { AGENCY } from '../data/agency';

export default function PageMeta({ title, description }) {
  useEffect(() => {
    document.title = title || AGENCY.defaultTitle;

    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      }
    }
  }, [title, description]);

  return null;
}
