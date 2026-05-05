// ============================================================
// FOOTER — Rodapé do site
// ✏️ Para mudar o número do WhatsApp: altere href="https://wa.me/558792536500"
// ✏️ Para mudar o Instagram: altere o href do link de Instagram
// ✏️ Para mudar links de desenvolvedor: altere os hrefs do GitHub e LinkedIn
// ✏️ Para mudar o copyright: altere o texto no final do arquivo
// ============================================================
import { Link } from 'react-router-dom';
import { Heart, Instagram, Github, Linkedin } from 'lucide-react';
import logoImg from '../img/Logo.png';

export default function Footer() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <img
              src={logoImg}
              alt="Cyenny Boutique"
              className="h-16 w-auto object-contain"
            />
            <p className="font-body text-sm text-muted-foreground mt-3 leading-relaxed max-w-xs">
              Peças exclusivas que expressam sua fé com estilo e elegância.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-body text-xs font-semibold tracking-[0.2em] text-foreground/50 mb-4">
              NAVEGAÇÃO
            </h4>
            <nav className="flex flex-col gap-2.5">
              <Link to="/" className="font-body text-sm text-foreground/70 hover:text-accent transition-colors">
                Início
              </Link>
              <Link to="/camisetas" className="font-body text-sm text-foreground/70 hover:text-accent transition-colors">
                Camisetas
              </Link>
              <Link to="/chaveiros" className="font-body text-sm text-foreground/70 hover:text-accent transition-colors">
                Chaveiros
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs font-semibold tracking-[0.2em] text-foreground/50 mb-4">
              CONTATO
            </h4>
            <p className="font-body text-sm text-foreground/70">
              Entre em contato pelo WhatsApp
            </p>
            <div className="flex flex-wrap gap-3 mt-3">
              <a
                href="https://wa.me/558792536500"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2.5 border border-border rounded-full text-xs font-body font-semibold tracking-wider hover:border-accent hover:text-accent transition-all"
              >
                WHATSAPP
              </a>
              <a
                href="https://www.instagram.com/cyennyboutique/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-border rounded-full text-xs font-body font-semibold tracking-wider hover:border-accent hover:text-accent transition-all"
              >
                <Instagram className="w-3.5 h-3.5" /> INSTAGRAM
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-muted-foreground">
            © 2026 Cyenny Boutique. Todos os direitos reservados.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <p className="font-body text-xs text-muted-foreground flex items-center gap-1">
              Feito com <Heart className="w-3 h-3 text-accent fill-accent" /> e fé
            </p>
            <span className="hidden sm:block text-muted-foreground/30">|</span>
            <p className="font-body text-xs text-muted-foreground">Desenvolvido por</p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/edward0k2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-body text-muted-foreground hover:text-accent transition-colors"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/jesus-eduardo-pereira/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-body text-muted-foreground hover:text-accent transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

