import { ImageSourcePropType } from 'react-native';

/**
 * Claves para habilidades de clase (prefijo 'skill-')
 */
export type SkillAssetKey = `skill-${string}`;
export type ItemAssetKey = `item-${string}`;

/**
 * Claves de activos registradas para la aplicación Patapon Companion.
 * Los nombres de clave corresponden exactamente a los nombres de archivo sin la extensión .png.
 */
export type AssetKey =
  // Logos
  | 'logo-patapon-1'
  | 'logo-patapon-2'
  | 'logo-patapon-3'
  // Hub
  | 'icon-clases'
  | 'icon-equipamiento'
  | 'icon-adicional'
  | 'icon-tips'
  // Héroes - Rama Escudo
  | 'hero-taterazay'
  | 'hero-destrobo'
  | 'hero-guardira'
  | 'hero-tondenga'
  | 'hero-myamsar'
  | 'hero-bowmunk'
  | 'hero-grenburr'
  // Héroes - Rama Lanza
  | 'hero-yarida'
  | 'hero-kibadda'
  | 'hero-piekron'
  | 'hero-pyokorider'
  | 'hero-wooyari'
  | 'hero-cannassault'
  | 'hero-charibasa'
  // Héroes - Rama Arco
  | 'hero-yumiyacha'
  | 'hero-wondabarappa'
  | 'hero-alosson'
  | 'hero-jamsch'
  | 'hero-oohoroc'
  | 'hero-pingrek'
  | 'hero-cannogabang'
  // Equipamiento y Encantamientos
  | 'eq-encantamientos'
  | 'eq-espada'
  | 'eq-espadon'
  | 'eq-hacha'
  | 'eq-garrote'
  | 'eq-daga'
  | 'eq-lanza'
  | 'eq-pica'
  | 'eq-arco'
  | 'eq-arco-largo'
  | 'eq-ballesta'
  | 'eq-cuerno'
  | 'eq-baculo'
  | 'eq-canon'
  | 'eq-escudo'
  | 'eq-escudo-grande'
  | 'eq-casco'
  | 'eq-hombrera'
  | 'eq-capa'
  | 'eq-carro'
  | 'eq-brazo'
  | 'eq-calzado'
  | 'eq-sable'
  | 'eq-cuchillo'
  | 'eq-gran-sable'
  | 'eq-alabarda'
  | 'eq-cuerno-largo'
  | 'eq-doble-cuerno'
  | 'eq-cetro'
  | 'eq-obus'
  | 'eq-laser'
  | 'eq-caballo'
  | 'eq-caballo-guerra'
  // Tips
  | 'arbol-escudo'
  | 'arbol-arco'
  | 'arbol-lanza'
  // Class Skills
  | SkillAssetKey
  // Items
  | ItemAssetKey;

/**
 * Registro de rutas relativas de archivo para cada activo.
 * Útil para mensajes informativos y de depuración cuando la imagen aún no está en disco.
 */
export const ASSET_FILE_PATHS: Record<string, string> = {
  // Logos
  'logo-patapon-1': 'assets/images/logos/logo-patapon-1.png',
  'logo-patapon-2': 'assets/images/logos/logo-patapon-2.png',
  'logo-patapon-3': 'assets/images/logos/logo-patapon-3.png',

  // Hub
  'icon-clases': 'assets/images/hub/icon-clases.png',
  'icon-equipamiento': 'assets/images/hub/icon-equipamiento.png',
  'icon-adicional': 'assets/images/hub/icon-adicional.png',
  'icon-tips': 'assets/images/hub/icon-tips.png',

  // Héroes - Rama Escudo
  'hero-taterazay': 'assets/images/heroes/escudo/hero-taterazay.png',
  'hero-destrobo': 'assets/images/heroes/escudo/hero-destrobo.png',
  'hero-guardira': 'assets/images/heroes/escudo/hero-guardira.png',
  'hero-tondenga': 'assets/images/heroes/escudo/hero-tondenga.png',
  'hero-myamsar': 'assets/images/heroes/escudo/hero-myamsar.png',
  'hero-bowmunk': 'assets/images/heroes/escudo/hero-bowmunk.png',
  'hero-grenburr': 'assets/images/heroes/escudo/hero-grenburr.png',

  // Héroes - Rama Lanza
  'hero-yarida': 'assets/images/heroes/lanza/hero-yarida.png',
  'hero-kibadda': 'assets/images/heroes/lanza/hero-kibadda.png',
  'hero-piekron': 'assets/images/heroes/lanza/hero-piekron.png',
  'hero-pyokorider': 'assets/images/heroes/lanza/hero-pyokorider.png',
  'hero-wooyari': 'assets/images/heroes/lanza/hero-wooyari.png',
  'hero-cannassault': 'assets/images/heroes/lanza/hero-cannassault.png',
  'hero-charibasa': 'assets/images/heroes/lanza/hero-charibasa.png',

  // Héroes - Rama Arco
  'hero-yumiyacha': 'assets/images/heroes/arco/hero-yumiyacha.png',
  'hero-wondabarappa': 'assets/images/heroes/arco/hero-wondabarappa.png',
  'hero-alosson': 'assets/images/heroes/arco/hero-alosson.png',
  'hero-jamsch': 'assets/images/heroes/arco/hero-jamsch.png',
  'hero-oohoroc': 'assets/images/heroes/arco/hero-oohoroc.png',
  'hero-pingrek': 'assets/images/heroes/arco/hero-pingrek.png',
  'hero-cannogabang': 'assets/images/heroes/arco/hero-cannogabang.png',

  // Equipamiento
  'eq-encantamientos': 'assets/images/equipamiento/eq-encantamientos.png',
  'eq-espada': 'assets/images/equipamiento/eq-espada.png',
  'eq-espadon': 'assets/images/equipamiento/eq-espadon.png',
  'eq-hacha': 'assets/images/equipamiento/eq-hacha.png',
  'eq-garrote': 'assets/images/equipamiento/eq-garrote.png',
  'eq-daga': 'assets/images/equipamiento/eq-daga.png',
  'eq-lanza': 'assets/images/equipamiento/eq-lanza.png',
  'eq-pica': 'assets/images/equipamiento/eq-pica.png',
  'eq-arco': 'assets/images/equipamiento/eq-arco.png',
  'eq-arco-largo': 'assets/images/equipamiento/eq-arco-largo.png',
  'eq-ballesta': 'assets/images/equipamiento/eq-ballesta.png',
  'eq-cuerno': 'assets/images/equipamiento/eq-cuerno.png',
  'eq-baculo': 'assets/images/equipamiento/eq-baculo.png',
  'eq-canon': 'assets/images/equipamiento/eq-canon.png',
  'eq-escudo': 'assets/images/equipamiento/eq-escudo.png',
  'eq-escudo-grande': 'assets/images/equipamiento/eq-escudo-grande.png',
  'eq-casco': 'assets/images/equipamiento/eq-casco.png',
  'eq-hombrera': 'assets/images/equipamiento/eq-hombrera.png',
  'eq-capa': 'assets/images/equipamiento/eq-capa.png',
  'eq-carro': 'assets/images/equipamiento/eq-carro.png',
  'eq-brazo': 'assets/images/equipamiento/eq-brazo.png',
  'eq-calzado': 'assets/images/equipamiento/eq-calzado.png',
  'eq-sable': 'assets/images/equipamiento/eq-sable.png',
  'eq-cuchillo': 'assets/images/equipamiento/eq-cuchillo.png',
  'eq-gran-sable': 'assets/images/equipamiento/eq-gran-sable.png',
  'eq-alabarda': 'assets/images/equipamiento/eq-alabarda.png',
  'eq-cuerno-largo': 'assets/images/equipamiento/eq-cuerno-largo.png',
  'eq-doble-cuerno': 'assets/images/equipamiento/eq-doble-cuerno.png',
  'eq-cetro': 'assets/images/equipamiento/eq-cetro.png',
  'eq-obus': 'assets/images/equipamiento/eq-obus.png',
  'eq-laser': 'assets/images/equipamiento/eq-laser.png',
  'eq-caballo': 'assets/images/equipamiento/eq-caballo.png',
  'eq-caballo-guerra': 'assets/images/equipamiento/eq-caballo-guerra.png',

  // Tips
  'arbol-escudo': 'assets/images/tips/arbol-escudo.png',
  'arbol-arco': 'assets/images/tips/arbol-arco.png',
  'arbol-lanza': 'assets/images/tips/arbol-lanza.png',

  // Class Skills - Rama Escudo (32)
  'skill-tat-cls-1': 'assets/images/skills/skill-tat-cls-1.png',
  'skill-tat-cls-2': 'assets/images/skills/skill-tat-cls-2.png',
  'skill-tat-cls-3': 'assets/images/skills/skill-tat-cls-3.png',
  'skill-tat-cls-4': 'assets/images/skills/skill-tat-cls-4.png',
  'skill-tat-cls-5': 'assets/images/skills/skill-tat-cls-5.png',
  'skill-ton-cls-1': 'assets/images/skills/skill-ton-cls-1.png',
  'skill-ton-cls-2': 'assets/images/skills/skill-ton-cls-2.png',
  'skill-ton-cls-3': 'assets/images/skills/skill-ton-cls-3.png',
  'skill-ton-cls-4': 'assets/images/skills/skill-ton-cls-4.png',
  'skill-des-cls-1': 'assets/images/skills/skill-des-cls-1.png',
  'skill-des-cls-2': 'assets/images/skills/skill-des-cls-2.png',
  'skill-des-cls-3': 'assets/images/skills/skill-des-cls-3.png',
  'skill-des-cls-4': 'assets/images/skills/skill-des-cls-4.png',
  'skill-des-cls-5': 'assets/images/skills/skill-des-cls-5.png',
  'skill-gua-cls-1': 'assets/images/skills/skill-gua-cls-1.png',
  'skill-gua-cls-2': 'assets/images/skills/skill-gua-cls-2.png',
  'skill-gua-cls-3': 'assets/images/skills/skill-gua-cls-3.png',
  'skill-gua-cls-4': 'assets/images/skills/skill-gua-cls-4.png',
  'skill-mya-cls-1': 'assets/images/skills/skill-mya-cls-1.png',
  'skill-mya-cls-2': 'assets/images/skills/skill-mya-cls-2.png',
  'skill-mya-cls-3': 'assets/images/skills/skill-mya-cls-3.png',
  'skill-mya-cls-4': 'assets/images/skills/skill-mya-cls-4.png',
  'skill-bow-cls-1': 'assets/images/skills/skill-bow-cls-1.png',
  'skill-bow-cls-2': 'assets/images/skills/skill-bow-cls-2.png',
  'skill-bow-cls-3': 'assets/images/skills/skill-bow-cls-3.png',
  'skill-bow-cls-4': 'assets/images/skills/skill-bow-cls-4.png',
  'skill-bow-cls-5': 'assets/images/skills/skill-bow-cls-5.png',
  'skill-gre-cls-1': 'assets/images/skills/skill-gre-cls-1.png',
  'skill-gre-cls-2': 'assets/images/skills/skill-gre-cls-2.png',
  'skill-gre-cls-3': 'assets/images/skills/skill-gre-cls-3.png',
  'skill-gre-cls-4': 'assets/images/skills/skill-gre-cls-4.png',
  'skill-gre-cls-5': 'assets/images/skills/skill-gre-cls-5.png',

  // Class Skills - Rama Lanza (29)
  'skill-yar-cls-1': 'assets/images/skills/skill-yar-cls-1.png',
  'skill-yar-cls-2': 'assets/images/skills/skill-yar-cls-2.png',
  'skill-yar-cls-3': 'assets/images/skills/skill-yar-cls-3.png',
  'skill-yar-cls-4': 'assets/images/skills/skill-yar-cls-4.png',
  'skill-kib-cls-1': 'assets/images/skills/skill-kib-cls-1.png',
  'skill-kib-cls-2': 'assets/images/skills/skill-kib-cls-2.png',
  'skill-kib-cls-3': 'assets/images/skills/skill-kib-cls-3.png',
  'skill-kib-cls-4': 'assets/images/skills/skill-kib-cls-4.png',
  'skill-pie-cls-1': 'assets/images/skills/skill-pie-cls-1.png',
  'skill-pie-cls-2': 'assets/images/skills/skill-pie-cls-2.png',
  'skill-pie-cls-3': 'assets/images/skills/skill-pie-cls-3.png',
  'skill-pie-cls-4': 'assets/images/skills/skill-pie-cls-4.png',
  'skill-cns-cls-1': 'assets/images/skills/skill-cns-cls-1.png',
  'skill-cns-cls-2': 'assets/images/skills/skill-cns-cls-2.png',
  'skill-cns-cls-3': 'assets/images/skills/skill-cns-cls-3.png',
  'skill-cns-cls-4': 'assets/images/skills/skill-cns-cls-4.png',
  'skill-pyo-cls-1': 'assets/images/skills/skill-pyo-cls-1.png',
  'skill-pyo-cls-2': 'assets/images/skills/skill-pyo-cls-2.png',
  'skill-pyo-cls-3': 'assets/images/skills/skill-pyo-cls-3.png',
  'skill-pyo-cls-4': 'assets/images/skills/skill-pyo-cls-4.png',
  'skill-woo-cls-1': 'assets/images/skills/skill-woo-cls-1.png',
  'skill-woo-cls-2': 'assets/images/skills/skill-woo-cls-2.png',
  'skill-woo-cls-3': 'assets/images/skills/skill-woo-cls-3.png',
  'skill-woo-cls-4': 'assets/images/skills/skill-woo-cls-4.png',
  'skill-woo-cls-5': 'assets/images/skills/skill-woo-cls-5.png',
  'skill-cha-cls-1': 'assets/images/skills/skill-cha-cls-1.png',
  'skill-cha-cls-2': 'assets/images/skills/skill-cha-cls-2.png',
  'skill-cha-cls-3': 'assets/images/skills/skill-cha-cls-3.png',
  'skill-cha-cls-4': 'assets/images/skills/skill-cha-cls-4.png',

  // Class Skills - Rama Arco (44)
  'skill-quickshot-2': 'assets/images/skills/skill-quickshot-2.png',
  'skill-quickshot-3': 'assets/images/skills/skill-quickshot-3.png',
  'skill-quickshot-4': 'assets/images/skills/skill-quickshot-4.png',
  'skill-quickshot-5': 'assets/images/skills/skill-quickshot-5.png',
  'skill-heave-ho-1': 'assets/images/skills/skill-heave-ho-1.png',
  'skill-heave-ho-2': 'assets/images/skills/skill-heave-ho-2.png',
  'skill-heave-ho-3': 'assets/images/skills/skill-heave-ho-3.png',
  'skill-heave-ho-4': 'assets/images/skills/skill-heave-ho-4.png',
  'skill-ice-wall': 'assets/images/skills/skill-ice-wall.png',
  'skill-freeze-trap': 'assets/images/skills/skill-freeze-trap.png',
  'skill-ice-buttress': 'assets/images/skills/skill-ice-buttress.png',
  'skill-health-recovery': 'assets/images/skills/skill-health-recovery.png',
  'skill-attack-speed-1': 'assets/images/skills/skill-attack-speed-1.png',
  'skill-attack-speed-2': 'assets/images/skills/skill-attack-speed-2.png',
  'skill-attack-speed-3': 'assets/images/skills/skill-attack-speed-3.png',
  'skill-attack-speed-4': 'assets/images/skills/skill-attack-speed-4.png',
  'skill-singe-1': 'assets/images/skills/skill-singe-1.png',
  'skill-singe-2': 'assets/images/skills/skill-singe-2.png',
  'skill-singe-3': 'assets/images/skills/skill-singe-3.png',
  'skill-singe-4': 'assets/images/skills/skill-singe-4.png',
  'skill-singe-5': 'assets/images/skills/skill-singe-5.png',
  'skill-volcano-1': 'assets/images/skills/skill-volcano-1.png',
  'skill-volcano-2': 'assets/images/skills/skill-volcano-2.png',
  'skill-volcano-3': 'assets/images/skills/skill-volcano-3.png',
  'skill-volcano-4': 'assets/images/skills/skill-volcano-4.png',
  'skill-volcano-5': 'assets/images/skills/skill-volcano-5.png',
  'skill-flash-crack-boom-1': 'assets/images/skills/skill-flash-crack-boom-1.png',
  'skill-flash-crack-boom-2': 'assets/images/skills/skill-flash-crack-boom-2.png',
  'skill-flash-crack-boom-3': 'assets/images/skills/skill-flash-crack-boom-3.png',
  'skill-flash-crack-boom-4': 'assets/images/skills/skill-flash-crack-boom-4.png',
  'skill-flash-crack-boom-5': 'assets/images/skills/skill-flash-crack-boom-5.png',
  'skill-darkfire': 'assets/images/skills/skill-darkfire.png',
  'skill-thunderific': 'assets/images/skills/skill-thunderific.png',
  'skill-nova-nova': 'assets/images/skills/skill-nova-nova.png',
  'skill-venomist': 'assets/images/skills/skill-venomist.png',
  'skill-catnap': 'assets/images/skills/skill-catnap.png',
  'skill-flame-on': 'assets/images/skills/skill-flame-on.png',
  'skill-poison-panic': 'assets/images/skills/skill-poison-panic.png',
  'skill-doom-shroom': 'assets/images/skills/skill-doom-shroom.png',
  'skill-cannon-skillz': 'assets/images/skills/skill-cannon-skillz.png',
  'skill-scattershot-skillz': 'assets/images/skills/skill-scattershot-skillz.png',
  'skill-laser-skillz': 'assets/images/skills/skill-laser-skillz.png',
  'skill-artillery-skillz': 'assets/images/skills/skill-artillery-skillz.png',
  'skill-incendiary-skillz': 'assets/images/skills/skill-incendiary-skillz.png',


  // Items - Taterazay-Class Weapons (9 Categories)
  'item-sword-sword': 'assets/images/items/sword/item-sword-sword.png',
  'item-sword-flame-sword': 'assets/images/items/sword/item-sword-flame-sword.png',
  'item-sword-ice-sword': 'assets/images/items/sword/item-sword-ice-sword.png',
  'item-sword-sleepy-sword': 'assets/images/items/sword/item-sword-sleepy-sword.png',
  'item-sword-drigonlay': 'assets/images/items/sword/item-sword-drigonlay.png',
  'item-sword-flangil': 'assets/images/items/sword/item-sword-flangil.png',
  'item-sword-castram': 'assets/images/items/sword/item-sword-castram.png',
  'item-sword-fendus': 'assets/images/items/sword/item-sword-fendus.png',
  'item-sword-tatepon-sword': 'assets/images/items/sword/item-sword-tatepon-sword.png',

  'item-blade-blade': 'assets/images/items/blade/item-blade-blade.png',
  'item-blade-lightning-blade': 'assets/images/items/blade/item-blade-lightning-blade.png',
  'item-blade-critical-blade': 'assets/images/items/blade/item-blade-critical-blade.png',
  'item-blade-tsuyugiri': 'assets/images/items/blade/item-blade-tsuyugiri.png',
  'item-blade-murapata': 'assets/images/items/blade/item-blade-murapata.png',
  'item-blade-blade-of-astria': 'assets/images/items/blade/item-blade-blade-of-astria.png',
  'item-blade-tsukigiri': 'assets/images/items/blade/item-blade-tsukigiri.png',

  'item-arm-arm': 'assets/images/items/arm/item-arm-arm.png',
  'item-arm-ice-arm': 'assets/images/items/arm/item-arm-ice-arm.png',
  'item-arm-repel-arm': 'assets/images/items/arm/item-arm-repel-arm.png',
  'item-arm-deathwringer': 'assets/images/items/arm/item-arm-deathwringer.png',
  'item-arm-great-golem-arm': 'assets/images/items/arm/item-arm-great-golem-arm.png',
  'item-arm-piringar-zingar': 'assets/images/items/arm/item-arm-piringar-zingar.png',
  'item-arm-chosans-arm': 'assets/images/items/arm/item-arm-chosans-arm.png',
  'item-arm-natures-touch': 'assets/images/items/arm/item-arm-natures-touch.png',
  'item-arm-super-megadogu-arm': 'assets/images/items/arm/item-arm-super-megadogu-arm.png',

  'item-dagger-dagger': 'assets/images/items/dagger/item-dagger-dagger.png',
  'item-dagger-critical-dagger': 'assets/images/items/dagger/item-dagger-critical-dagger.png',
  'item-dagger-sleepy-dagger': 'assets/images/items/dagger/item-dagger-sleepy-dagger.png',
  'item-dagger-crablessa': 'assets/images/items/dagger/item-dagger-crablessa.png',
  'item-dagger-feisho': 'assets/images/items/dagger/item-dagger-feisho.png',
  'item-dagger-krauser': 'assets/images/items/dagger/item-dagger-krauser.png',

  'item-shiv-shiv': 'assets/images/items/shiv/item-shiv-shiv.png',
  'item-shiv-poison-shiv': 'assets/images/items/shiv/item-shiv-poison-shiv.png',
  'item-shiv-heltopays-kiss': 'assets/images/items/shiv/item-shiv-heltopays-kiss.png',
  'item-shiv-goliamons-shiv': 'assets/images/items/shiv/item-shiv-goliamons-shiv.png',
  'item-shiv-holymadda-shiv': 'assets/images/items/shiv/item-shiv-holymadda-shiv.png',
  'item-shiv-pain-of-pentavus': 'assets/images/items/shiv/item-shiv-pain-of-pentavus.png',

  'item-greatsword-greatsword': 'assets/images/items/greatsword/item-greatsword-greatsword.png',
  'item-greatsword-critical-greatsword': 'assets/images/items/greatsword/item-greatsword-critical-greatsword.png',
  'item-greatsword-ice-greatsword': 'assets/images/items/greatsword/item-greatsword-ice-greatsword.png',
  'item-greatsword-quagar': 'assets/images/items/greatsword/item-greatsword-quagar.png',
  'item-greatsword-excalipon': 'assets/images/items/greatsword/item-greatsword-excalipon.png',
  'item-greatsword-serberker': 'assets/images/items/greatsword/item-greatsword-serberker.png',
  'item-greatsword-caladbong': 'assets/images/items/greatsword/item-greatsword-caladbong.png',

  'item-greatblade-greatblade': 'assets/images/items/greatblade/item-greatblade-greatblade.png',
  'item-greatblade-flame-greatblade': 'assets/images/items/greatblade/item-greatblade-flame-greatblade.png',
  'item-greatblade-mono-hoshibo': 'assets/images/items/greatblade/item-greatblade-mono-hoshibo.png',
  'item-greatblade-onigiris-greatblade': 'assets/images/items/greatblade/item-greatblade-onigiris-greatblade.png',
  'item-greatblade-murasamune': 'assets/images/items/greatblade/item-greatblade-murasamune.png',
  'item-greatblade-kusanakin': 'assets/images/items/greatblade/item-greatblade-kusanakin.png',

  'item-axe-axe': 'assets/images/items/axe/item-axe-axe.png',
  'item-axe-stagger-axe': 'assets/images/items/axe/item-axe-stagger-axe.png',
  'item-axe-poison-axe': 'assets/images/items/axe/item-axe-poison-axe.png',
  'item-axe-hilkingas-chillaxe': 'assets/images/items/axe/item-axe-hilkingas-chillaxe.png',
  'item-axe-susurapon': 'assets/images/items/axe/item-axe-susurapon.png',
  'item-axe-axe-of-hanboon': 'assets/images/items/axe/item-axe-axe-of-hanboon.png',
  'item-axe-bumpalion-axe': 'assets/images/items/axe/item-axe-bumpalion-axe.png',

  'item-club-club': 'assets/images/items/club/item-club-club.png',
  'item-club-lightning-club': 'assets/images/items/club/item-club-lightning-club.png',
  'item-club-dreamweaver': 'assets/images/items/club/item-club-dreamweaver.png',
  'item-club-genmaru': 'assets/images/items/club/item-club-genmaru.png',
  'item-club-mjollnir': 'assets/images/items/club/item-club-mjollnir.png',
  'item-club-thor': 'assets/images/items/club/item-club-thor.png',
  'item-club-humthors-harm': 'assets/images/items/club/item-club-humthors-harm.png',

  // Items - Yarida-Class Weapons (3 Categories)
  'item-spear-spear': 'assets/images/items/spear/item-spear-spear.png',
  'item-spear-flame-spear': 'assets/images/items/spear/item-spear-flame-spear.png',
  'item-spear-critical-spear': 'assets/images/items/spear/item-spear-critical-spear.png',
  'item-spear-palkyrias-flight': 'assets/images/items/spear/item-spear-palkyrias-flight.png',
  'item-spear-poseipons-trident': 'assets/images/items/spear/item-spear-poseipons-trident.png',
  'item-spear-dokaknels-fang': 'assets/images/items/spear/item-spear-dokaknels-fang.png',
  'item-spear-yaripons-spear': 'assets/images/items/spear/item-spear-yaripons-spear.png',

  'item-pike-pike': 'assets/images/items/pike/item-pike-pike.png',
  'item-pike-ice-pike': 'assets/images/items/pike/item-pike-ice-pike.png',
  'item-pike-stagger-pike': 'assets/images/items/pike/item-pike-stagger-pike.png',
  'item-pike-goldora': 'assets/images/items/pike/item-pike-goldora.png',
  'item-pike-pointidon': 'assets/images/items/pike/item-pike-pointidon.png',
  'item-pike-super-cedar-log': 'assets/images/items/pike/item-pike-super-cedar-log.png',
  'item-pike-lance-of-asuwish': 'assets/images/items/pike/item-pike-lance-of-asuwish.png',

  'item-halberd-halberd': 'assets/images/items/halberd/item-halberd-halberd.png',
  'item-halberd-fire-lance': 'assets/images/items/halberd/item-halberd-fire-lance.png',
  'item-halberd-ice-lance': 'assets/images/items/halberd/item-halberd-ice-lance.png',
  'item-halberd-stagger-lance': 'assets/images/items/halberd/item-halberd-stagger-lance.png',
  'item-halberd-romulus-halberd': 'assets/images/items/halberd/item-halberd-romulus-halberd.png',
  'item-halberd-battachin': 'assets/images/items/halberd/item-halberd-battachin.png',
  'item-halberd-murakumon': 'assets/images/items/halberd/item-halberd-murakumon.png',
  'item-halberd-gugnir': 'assets/images/items/halberd/item-halberd-gugnir.png',
  'item-halberd-hotenpons-halberd': 'assets/images/items/halberd/item-halberd-hotenpons-halberd.png',

  // Items - Yumiyacha-Class Weapons (11 Categories)
  'item-bow-bow': 'assets/images/items/bow/item-bow-bow.png',
  'item-bow-flame-bow': 'assets/images/items/bow/item-bow-flame-bow.png',
  'item-bow-sleepy-bow': 'assets/images/items/bow/item-bow-sleepy-bow.png',
  'item-bow-bow-of-apollopon': 'assets/images/items/bow/item-bow-bow-of-apollopon.png',
  'item-bow-yamibashiri': 'assets/images/items/bow/item-bow-yamibashiri.png',
  'item-bow-raijinpons-bow': 'assets/images/items/bow/item-bow-raijinpons-bow.png',
  'item-bow-yumipons-bow': 'assets/images/items/bow/item-bow-yumipons-bow.png',

  'item-longbow-longbow': 'assets/images/items/longbow/item-longbow-longbow.png',
  'item-longbow-stagger-longbow': 'assets/images/items/longbow/item-longbow-stagger-longbow.png',
  'item-longbow-crossbow-of-faible': 'assets/images/items/longbow/item-longbow-crossbow-of-faible.png',
  'item-longbow-krakabom-crossbow': 'assets/images/items/longbow/item-longbow-krakabom-crossbow.png',
  'item-longbow-yoichiro': 'assets/images/items/longbow/item-longbow-yoichiro.png',
  'item-longbow-goweecha-gun': 'assets/images/items/longbow/item-longbow-goweecha-gun.png',

  'item-crossbow-crossbow': 'assets/images/items/crossbow/item-crossbow-crossbow.png',
  'item-crossbow-ice-crossbow': 'assets/images/items/crossbow/item-crossbow-ice-crossbow.png',
  'item-crossbow-repel-crossbow': 'assets/images/items/crossbow/item-crossbow-repel-crossbow.png',
  'item-crossbow-the-machinator': 'assets/images/items/crossbow/item-crossbow-the-machinator.png',
  'item-crossbow-illiamtels-overture': 'assets/images/items/crossbow/item-crossbow-illiamtels-overture.png',
  'item-crossbow-teskatori-shooter': 'assets/images/items/crossbow/item-crossbow-teskatori-shooter.png',
  'item-crossbow-dekiramoss-crossbow': 'assets/images/items/crossbow/item-crossbow-dekiramoss-crossbow.png',

  'item-horn-horn': 'assets/images/items/horn/item-horn-horn.png',
  'item-horn-ice-horn': 'assets/images/items/horn/item-horn-ice-horn.png',
  'item-horn-flame-horn': 'assets/images/items/horn/item-horn-flame-horn.png',
  'item-horn-healixir-tuba': 'assets/images/items/horn/item-horn-healixir-tuba.png',
  'item-horn-dragonap-tuba': 'assets/images/items/horn/item-horn-dragonap-tuba.png',
  'item-horn-sonic-demonslayer': 'assets/images/items/horn/item-horn-sonic-demonslayer.png',
  'item-horn-bellophone': 'assets/images/items/horn/item-horn-bellophone.png',

  'item-longhorn-longhorn': 'assets/images/items/longhorn/item-longhorn-longhorn.png',
  'item-longhorn-stagger-longhorn': 'assets/images/items/longhorn/item-longhorn-stagger-longhorn.png',
  'item-longhorn-sleepy-longhorn': 'assets/images/items/longhorn/item-longhorn-sleepy-longhorn.png',
  'item-longhorn-horn-of-homugai': 'assets/images/items/longhorn/item-longhorn-horn-of-homugai.png',
  'item-longhorn-megaslayer': 'assets/images/items/longhorn/item-longhorn-megaslayer.png',
  'item-longhorn-great-howl': 'assets/images/items/longhorn/item-longhorn-great-howl.png',
  'item-longhorn-tuba-of-panchunan': 'assets/images/items/longhorn/item-longhorn-tuba-of-panchunan.png',

  'item-twinhorn-twinhorn': 'assets/images/items/twinhorn/item-twinhorn-twinhorn.png',
  'item-twinhorn-lightning-twinhorn': 'assets/images/items/twinhorn/item-twinhorn-lightning-twinhorn.png',
  'item-twinhorn-poison-twinhorn': 'assets/images/items/twinhorn/item-twinhorn-poison-twinhorn.png',
  'item-twinhorn-horns-of-hamlin': 'assets/images/items/twinhorn/item-twinhorn-horns-of-hamlin.png',
  'item-twinhorn-sirens-song': 'assets/images/items/twinhorn/item-twinhorn-sirens-song.png',
  'item-twinhorn-spriggans-song': 'assets/images/items/twinhorn/item-twinhorn-spriggans-song.png',
  'item-twinhorn-gjallarborn': 'assets/images/items/twinhorn/item-twinhorn-gjallarborn.png',

  'item-staff-staff': 'assets/images/items/staff/item-staff-staff.png',
  'item-staff-fireball-staff': 'assets/images/items/staff/item-staff-fireball-staff.png',
  'item-staff-firewall-staff': 'assets/images/items/staff/item-staff-firewall-staff.png',
  'item-staff-lightning-staff': 'assets/images/items/staff/item-staff-lightning-staff.png',
  'item-staff-thunderstorm-staff': 'assets/images/items/staff/item-staff-thunderstorm-staff.png',
  'item-staff-flamesea-staff': 'assets/images/items/staff/item-staff-flamesea-staff.png',
  'item-staff-jewelsword-staff': 'assets/images/items/staff/item-staff-jewelsword-staff.png',
  'item-staff-holymist-staff': 'assets/images/items/staff/item-staff-holymist-staff.png',
  'item-staff-darkvenom-staff': 'assets/images/items/staff/item-staff-darkvenom-staff.png',
  'item-staff-phoenix-staff': 'assets/images/items/staff/item-staff-phoenix-staff.png',

  'item-scepter-scepter': 'assets/images/items/scepter/item-scepter-scepter.png',
  'item-scepter-purity-scepter': 'assets/images/items/scepter/item-scepter-purity-scepter.png',
  'item-scepter-healing-scepter': 'assets/images/items/scepter/item-scepter-healing-scepter.png',
  'item-scepter-defense-scepter': 'assets/images/items/scepter/item-scepter-defense-scepter.png',
  'item-scepter-firefighter-scepter': 'assets/images/items/scepter/item-scepter-firefighter-scepter.png',
  'item-scepter-defrost-scepter': 'assets/images/items/scepter/item-scepter-defrost-scepter.png',
  'item-scepter-sleepless-scepter': 'assets/images/items/scepter/item-scepter-sleepless-scepter.png',
  'item-scepter-antivenom-scepter': 'assets/images/items/scepter/item-scepter-antivenom-scepter.png',
  'item-scepter-maelstrom-scepter': 'assets/images/items/scepter/item-scepter-maelstrom-scepter.png',
  'item-scepter-scepter-of-rahmon': 'assets/images/items/scepter/item-scepter-scepter-of-rahmon.png',

  'item-cannon-cannon': 'assets/images/items/cannon/item-cannon-cannon.png',
  'item-cannon-flame-cannon': 'assets/images/items/cannon/item-cannon-flame-cannon.png',
  'item-cannon-bonkadonk-cannon': 'assets/images/items/cannon/item-cannon-bonkadonk-cannon.png',
  'item-cannon-lullablight': 'assets/images/items/cannon/item-cannon-lullablight.png',
  'item-cannon-universatile-cannon': 'assets/images/items/cannon/item-cannon-universatile-cannon.png',

  'item-howitzer-howitzer': 'assets/images/items/howitzer/item-howitzer-howitzer.png',
  'item-howitzer-ice-howitzer': 'assets/images/items/howitzer/item-howitzer-ice-howitzer.png',
  'item-howitzer-euryalus': 'assets/images/items/howitzer/item-howitzer-euryalus.png',
  'item-howitzer-dreadmare': 'assets/images/items/howitzer/item-howitzer-dreadmare.png',
  'item-howitzer-eisaiho': 'assets/images/items/howitzer/item-howitzer-eisaiho.png',

  'item-laser-laser': 'assets/images/items/laser/item-laser-laser.png',
  'item-laser-critical-laser': 'assets/images/items/laser/item-laser-critical-laser.png',
  'item-laser-hoirenho': 'assets/images/items/laser/item-laser-hoirenho.png',
  'item-laser-ichigeki': 'assets/images/items/laser/item-laser-ichigeki.png',
  'item-laser-sunflare-laser': 'assets/images/items/laser/item-laser-sunflare-laser.png',

  // Items - Defensive Equipment (9 Categories)
  // Helmets
  'item-helmet-helm': 'assets/images/items/helmet/item-helmet-helm.png',
  'item-helmet-flame-helm': 'assets/images/items/helmet/item-helmet-flame-helm.png',
  'item-helmet-ice-helm': 'assets/images/items/helmet/item-helmet-ice-helm.png',
  'item-helmet-lightning-helm': 'assets/images/items/helmet/item-helmet-lightning-helm.png',
  'item-helmet-tahla-helm': 'assets/images/items/helmet/item-helmet-tahla-helm.png',
  'item-helmet-bunny-hood': 'assets/images/items/helmet/item-helmet-bunny-hood.png',
  'item-helmet-tebenos-helm': 'assets/images/items/helmet/item-helmet-tebenos-helm.png',
  'item-helmet-samurai-helm': 'assets/images/items/helmet/item-helmet-samurai-helm.png',
  'item-helmet-marumenko-helm': 'assets/images/items/helmet/item-helmet-marumenko-helm.png',
  'item-helmet-dolmorn-helm': 'assets/images/items/helmet/item-helmet-dolmorn-helm.png',

  // Shields
  'item-shield-shield': 'assets/images/items/shield/item-shield-shield.png',
  'item-shield-flame-shield': 'assets/images/items/shield/item-shield-flame-shield.png',
  'item-shield-ice-shield': 'assets/images/items/shield/item-shield-ice-shield.png',
  'item-shield-eyeball-shield': 'assets/images/items/shield/item-shield-eyeball-shield.png',
  'item-shield-stinger-shield': 'assets/images/items/shield/item-shield-stinger-shield.png',
  'item-shield-galapagos-shield': 'assets/images/items/shield/item-shield-galapagos-shield.png',
  'item-shield-octagon-shield': 'assets/images/items/shield/item-shield-octagon-shield.png',
  'item-shield-fireblessed-shield': 'assets/images/items/shield/item-shield-fireblessed-shield.png',
  'item-shield-alldemonium-shield': 'assets/images/items/shield/item-shield-alldemonium-shield.png',
  'item-shield-oharan-shield': 'assets/images/items/shield/item-shield-oharan-shield.png',

  // Greatshields
  'item-greatshield-greatshield': 'assets/images/items/greatshield/item-greatshield-greatshield.png',
  'item-greatshield-poison-greatshield': 'assets/images/items/greatshield/item-greatshield-poison-greatshield.png',
  'item-greatshield-grond-greatshield': 'assets/images/items/greatshield/item-greatshield-grond-greatshield.png',
  'item-greatshield-aegis': 'assets/images/items/greatshield/item-greatshield-aegis.png',
  'item-greatshield-tokoyomamori': 'assets/images/items/greatshield/item-greatshield-tokoyomamori.png',
  'item-greatshield-bacteon-greatshield': 'assets/images/items/greatshield/item-greatshield-bacteon-greatshield.png',
  'item-greatshield-greatshield-of-ironimo': 'assets/images/items/greatshield/item-greatshield-greatshield-of-ironimo.png',

  // Shoulderguards
  'item-shoulderguard-shoulderguard': 'assets/images/items/shoulderguard/item-shoulderguard-shoulderguard.png',
  'item-shoulderguard-flame-shoulders': 'assets/images/items/shoulderguard/item-shoulderguard-flame-shoulders.png',
  'item-shoulderguard-ice-shoulders': 'assets/images/items/shoulderguard/item-shoulderguard-ice-shoulders.png',
  'item-shoulderguard-frayolas-spaulders': 'assets/images/items/shoulderguard/item-shoulderguard-frayolas-spaulders.png',
  'item-shoulderguard-lonestars': 'assets/images/items/shoulderguard/item-shoulderguard-lonestars.png',
  'item-shoulderguard-crono-riggers': 'assets/images/items/shoulderguard/item-shoulderguard-crono-riggers.png',
  'item-shoulderguard-gydeens-shoulders': 'assets/images/items/shoulderguard/item-shoulderguard-gydeens-shoulders.png',

  // Capes
  'item-cape-cape': 'assets/images/items/cape/item-cape-cape.png',
  'item-cape-flame-cape': 'assets/images/items/cape/item-cape-flame-cape.png',
  'item-cape-ice-cape': 'assets/images/items/cape/item-cape-ice-cape.png',
  'item-cape-cape-of-ulysses': 'assets/images/items/cape/item-cape-cape-of-ulysses.png',
  'item-cape-frejas-cape': 'assets/images/items/cape/item-cape-frejas-cape.png',
  'item-cape-vamp-cloak': 'assets/images/items/cape/item-cape-vamp-cloak.png',
  'item-cape-nemean-cloak': 'assets/images/items/cape/item-cape-nemean-cloak.png',

  // Shoes
  'item-shoe-shoes': 'assets/images/items/shoe/item-shoe-shoes.png',
  'item-shoe-flame-boots': 'assets/images/items/shoe/item-shoe-flame-boots.png',
  'item-shoe-wide-awake-boots': 'assets/images/items/shoe/item-shoe-wide-awake-boots.png',
  'item-shoe-moonwalkers': 'assets/images/items/shoe/item-shoe-moonwalkers.png',
  'item-shoe-alarium-stompers': 'assets/images/items/shoe/item-shoe-alarium-stompers.png',
  'item-shoe-lilith-shoes': 'assets/images/items/shoe/item-shoe-lilith-shoes.png',
  'item-shoe-hermerossas-sandals': 'assets/images/items/shoe/item-shoe-hermerossas-sandals.png',

  // Horses
  'item-horse-horse': 'assets/images/items/horse/item-horse-horse.png',
  'item-horse-flame-horse': 'assets/images/items/horse/item-horse-flame-horse.png',
  'item-horse-sibericus-the-frosty': 'assets/images/items/horse/item-horse-sibericus-the-frosty.png',
  'item-horse-bullgam-the-bully': 'assets/images/items/horse/item-horse-bullgam-the-bully.png',
  'item-horse-ponbiscuit': 'assets/images/items/horse/item-horse-ponbiscuit.png',
  'item-horse-halcypon': 'assets/images/items/horse/item-horse-halcypon.png',

  // Warhorses
  'item-warhorse-warhorse': 'assets/images/items/warhorse/item-warhorse-warhorse.png',
  'item-warhorse-ice-warhorse': 'assets/images/items/warhorse/item-warhorse-ice-warhorse.png',
  'item-warhorse-poison-warhorse': 'assets/images/items/warhorse/item-warhorse-poison-warhorse.png',
  'item-warhorse-deep-impact': 'assets/images/items/warhorse/item-warhorse-deep-impact.png',
  'item-warhorse-kotenho-the-king': 'assets/images/items/warhorse/item-warhorse-kotenho-the-king.png',
  'item-warhorse-ponteo-the-victorious': 'assets/images/items/warhorse/item-warhorse-ponteo-the-victorious.png',
  'item-warhorse-apabao-the-absolute': 'assets/images/items/warhorse/item-warhorse-apabao-the-absolute.png',

  // Chariots
  'item-chariot-chariot': 'assets/images/items/chariot/item-chariot-chariot.png',
  'item-chariot-ice-chariot': 'assets/images/items/chariot/item-chariot-ice-chariot.png',
  'item-chariot-the-silencer': 'assets/images/items/chariot/item-chariot-the-silencer.png',
  'item-chariot-ruemelter': 'assets/images/items/chariot/item-chariot-ruemelter.png',
  'item-chariot-silver-murzephone': 'assets/images/items/chariot/item-chariot-silver-murzephone.png',
  'item-chariot-chariot-of-light': 'assets/images/items/chariot/item-chariot-chariot-of-light.png',
  'item-chariot-deedsarus-darktank': 'assets/images/items/chariot/item-chariot-deedsarus-darktank.png',
  'item-chariot-gargan-war-machine': 'assets/images/items/chariot/item-chariot-gargan-war-machine.png',

  // Nuevos ítems sincronizados desde Patapon Wiki
  'item-sword-the-butcher': 'assets/images/items/sword/item-sword-the-butcher.png',
  'item-arm-sleepy-arm': 'assets/images/items/arm/item-arm-sleepy-arm.png',
  'item-greatblade-sleepy-greatblade': 'assets/images/items/greatblade/item-greatblade-sleepy-greatblade.png',
  'item-spear-repel-spear': 'assets/images/items/spear/item-spear-repel-spear.png',
  'item-spear-gesundbeit': 'assets/images/items/spear/item-spear-gesundbeit.png',
  'item-spear-yumspar': 'assets/images/items/spear/item-spear-yumspar.png',
  'item-halberd-incensar': 'assets/images/items/halberd/item-halberd-incensar.png',
  'item-longbow-poison-longbow': 'assets/images/items/longbow/item-longbow-poison-longbow.png',
  'item-helmet-shubaba-gale-helm': 'assets/images/items/helmet/item-helmet-shubaba-gale-helm.png',
  'item-helmet-malevolent-uramus-helm': 'assets/images/items/helmet/item-helmet-malevolent-uramus-helm.png',
  'item-helmet-bald-cap': 'assets/images/items/helmet/item-helmet-bald-cap.png',
  'item-helmet-clown-helm': 'assets/images/items/helmet/item-helmet-clown-helm.png',
  'item-helmet-otherworld-jupiter-head': 'assets/images/items/helmet/item-helmet-otherworld-jupiter-head.png',
  'item-helmet-gero-helm-of-valor': 'assets/images/items/helmet/item-helmet-gero-helm-of-valor.png',
  'item-helmet-straw-boing-helm': 'assets/images/items/helmet/item-helmet-straw-boing-helm.png',
  'item-helmet-thief-jirokichi-helm': 'assets/images/items/helmet/item-helmet-thief-jirokichi-helm.png',
  'item-helmet-masamune-helm': 'assets/images/items/helmet/item-helmet-masamune-helm.png',
  'item-helmet-karib-rampage-helm': 'assets/images/items/helmet/item-helmet-karib-rampage-helm.png',
  'item-helmet-marina-sea-helm': 'assets/images/items/helmet/item-helmet-marina-sea-helm.png',
  'item-horse-wide-awake-horse': 'assets/images/items/horse/item-horse-wide-awake-horse.png',
  'item-chariot-flame-chariot': 'assets/images/items/chariot/item-chariot-flame-chariot.png',
  'item-chariot-critical-chariot': 'assets/images/items/chariot/item-chariot-critical-chariot.png',
};

/**
 * IMPORTANTE - MANEJO SEGURO DE IMÁGENES LOCALES PARA METRO BUNDLER:
 * Metro Bundler falla al compilar si encuentra un `require(...)` estático hacia un archivo inexistente en disco.
 * Por defecto, todos los activos mapean a `null` hasta que los archivos .png reales sean copiados.
 * Cuando agregues los archivos a la carpeta `assets/images/`, descomenta la línea correspondiente.
 */
export const ASSET_MAP: Record<string, ImageSourcePropType | null> = {
  // Logos
  'logo-patapon-1': require('../assets/images/logos/logo-patapon-1.png'),
  'logo-patapon-2': require('../assets/images/logos/logo-patapon-2.png'),
  'logo-patapon-3': require('../assets/images/logos/logo-patapon-3.png'),

  // Hub
  'icon-clases': require('../assets/images/hub/icon-clases.png'),
  'icon-equipamiento': require('../assets/images/hub/icon-equipamiento.png'),
  'icon-adicional': require('../assets/images/hub/icon-adicional.png'),
  'icon-tips': require('../assets/images/hub/icon-tips.png'),

  // Héroes - Rama Escudo
  'hero-taterazay': require('../assets/images/heroes/escudo/hero-taterazay.png'),
  'hero-destrobo': require('../assets/images/heroes/escudo/hero-destrobo.png'),
  'hero-guardira': require('../assets/images/heroes/escudo/hero-guardira.png'),
  'hero-tondenga': require('../assets/images/heroes/escudo/hero-tondenga.png'),
  'hero-myamsar': require('../assets/images/heroes/escudo/hero-myamsar.png'),
  'hero-bowmunk': require('../assets/images/heroes/escudo/hero-bowmunk.png'),
  'hero-grenburr': require('../assets/images/heroes/escudo/hero-grenburr.png'),

  // Héroes - Rama Lanza
  'hero-yarida': require('../assets/images/heroes/lanza/hero-yarida.png'),
  'hero-kibadda': require('../assets/images/heroes/lanza/hero-kibadda.png'),
  'hero-piekron': require('../assets/images/heroes/lanza/hero-piekron.png'),
  'hero-pyokorider': require('../assets/images/heroes/lanza/hero-pyokorider.png'),
  'hero-wooyari': require('../assets/images/heroes/lanza/hero-wooyari.png'),
  'hero-cannassault': require('../assets/images/heroes/lanza/hero-cannassault.png'),
  'hero-charibasa': require('../assets/images/heroes/lanza/hero-charibasa.png'),

  // Héroes - Rama Arco
  'hero-yumiyacha': require('../assets/images/heroes/arco/hero-yumiyacha.png'),
  'hero-wondabarappa': require('../assets/images/heroes/arco/hero-wondabarappa.png'),
  'hero-alosson': require('../assets/images/heroes/arco/hero-alosson.png'),
  'hero-jamsch': require('../assets/images/heroes/arco/hero-jamsch.png'),
  'hero-oohoroc': require('../assets/images/heroes/arco/hero-oohoroc.png'),
  'hero-pingrek': require('../assets/images/heroes/arco/hero-pingrek.png'),
  'hero-cannogabang': require('../assets/images/heroes/arco/hero-cannogabang.png'),

  // Equipamiento y Encantamientos
  'eq-encantamientos': require('../assets/images/equipamiento/eq-encantamientos.png'),
  'eq-espada': require('../assets/images/equipamiento/eq-espada.png'),
  'eq-espadon': require('../assets/images/equipamiento/eq-espadon.png'),
  'eq-hacha': require('../assets/images/equipamiento/eq-hacha.png'),
  'eq-garrote': require('../assets/images/equipamiento/eq-garrote.png'),
  'eq-daga': require('../assets/images/equipamiento/eq-daga.png'),
  'eq-lanza': require('../assets/images/equipamiento/eq-lanza.png'),
  'eq-pica': require('../assets/images/equipamiento/eq-pica.png'),
  'eq-arco': require('../assets/images/equipamiento/eq-arco.png'),
  'eq-arco-largo': require('../assets/images/equipamiento/eq-arco-largo.png'),
  'eq-ballesta': require('../assets/images/equipamiento/eq-ballesta.png'),
  'eq-cuerno': require('../assets/images/equipamiento/eq-cuerno.png'),
  'eq-baculo': require('../assets/images/equipamiento/eq-baculo.png'),
  'eq-canon': require('../assets/images/equipamiento/eq-canon.png'),
  'eq-escudo': require('../assets/images/equipamiento/eq-escudo.png'),
  'eq-escudo-grande': require('../assets/images/equipamiento/eq-escudo-grande.png'),
  'eq-casco': require('../assets/images/equipamiento/eq-casco.png'),
  'eq-hombrera': require('../assets/images/equipamiento/eq-hombrera.png'),
  'eq-capa': require('../assets/images/equipamiento/eq-capa.png'),
  'eq-carro': require('../assets/images/equipamiento/eq-carro.png'),
  'eq-brazo': require('../assets/images/equipamiento/eq-brazo.png'),
  'eq-calzado': require('../assets/images/equipamiento/eq-calzado.png'),
  'eq-sable': require('../assets/images/equipamiento/eq-sable.png'),
  'eq-cuchillo': require('../assets/images/equipamiento/eq-cuchillo.png'),
  'eq-gran-sable': require('../assets/images/equipamiento/eq-gran-sable.png'),
  'eq-alabarda': require('../assets/images/equipamiento/eq-alabarda.png'),
  'eq-cuerno-largo': require('../assets/images/equipamiento/eq-cuerno-largo.png'),
  'eq-doble-cuerno': require('../assets/images/equipamiento/eq-doble-cuerno.png'),
  'eq-cetro': require('../assets/images/equipamiento/eq-cetro.png'),
  'eq-obus': require('../assets/images/equipamiento/eq-obus.png'),
  'eq-laser': require('../assets/images/equipamiento/eq-laser.png'),
  'eq-caballo': require('../assets/images/equipamiento/eq-caballo.png'),
  'eq-caballo-guerra': require('../assets/images/equipamiento/eq-caballo-guerra.png'),

  // Tips
  'arbol-escudo': require('../assets/images/tips/arbol-escudo.png'),
  'arbol-arco': require('../assets/images/tips/arbol-arco.png'),
  'arbol-lanza': require('../assets/images/tips/arbol-lanza.png'),

  // Class Skills - Rama Escudo (32)
  'skill-tat-cls-1': require('../assets/images/skills/skill-tat-cls-1.png'),
  'skill-tat-cls-2': require('../assets/images/skills/skill-tat-cls-2.png'),
  'skill-tat-cls-3': require('../assets/images/skills/skill-tat-cls-3.png'),
  'skill-tat-cls-4': require('../assets/images/skills/skill-tat-cls-4.png'),
  'skill-tat-cls-5': require('../assets/images/skills/skill-tat-cls-5.png'),
  'skill-ton-cls-1': require('../assets/images/skills/skill-ton-cls-1.png'),
  'skill-ton-cls-2': require('../assets/images/skills/skill-ton-cls-2.png'),
  'skill-ton-cls-3': require('../assets/images/skills/skill-ton-cls-3.png'),
  'skill-ton-cls-4': require('../assets/images/skills/skill-ton-cls-4.png'),
  'skill-des-cls-1': require('../assets/images/skills/skill-des-cls-1.png'),
  'skill-des-cls-2': require('../assets/images/skills/skill-des-cls-2.png'),
  'skill-des-cls-3': require('../assets/images/skills/skill-des-cls-3.png'),
  'skill-des-cls-4': require('../assets/images/skills/skill-des-cls-4.png'),
  'skill-des-cls-5': require('../assets/images/skills/skill-des-cls-5.png'),
  'skill-gua-cls-1': require('../assets/images/skills/skill-gua-cls-1.png'),
  'skill-gua-cls-2': require('../assets/images/skills/skill-gua-cls-2.png'),
  'skill-gua-cls-3': require('../assets/images/skills/skill-gua-cls-3.png'),
  'skill-gua-cls-4': require('../assets/images/skills/skill-gua-cls-4.png'),
  'skill-mya-cls-1': require('../assets/images/skills/skill-mya-cls-1.png'),
  'skill-mya-cls-2': require('../assets/images/skills/skill-mya-cls-2.png'),
  'skill-mya-cls-3': require('../assets/images/skills/skill-mya-cls-3.png'),
  'skill-mya-cls-4': require('../assets/images/skills/skill-mya-cls-4.png'),
  'skill-bow-cls-1': require('../assets/images/skills/skill-bow-cls-1.png'),
  'skill-bow-cls-2': require('../assets/images/skills/skill-bow-cls-2.png'),
  'skill-bow-cls-3': require('../assets/images/skills/skill-bow-cls-3.png'),
  'skill-bow-cls-4': require('../assets/images/skills/skill-bow-cls-4.png'),
  'skill-bow-cls-5': require('../assets/images/skills/skill-bow-cls-5.png'),
  'skill-gre-cls-1': require('../assets/images/skills/skill-gre-cls-1.png'),
  'skill-gre-cls-2': require('../assets/images/skills/skill-gre-cls-2.png'),
  'skill-gre-cls-3': require('../assets/images/skills/skill-gre-cls-3.png'),
  'skill-gre-cls-4': require('../assets/images/skills/skill-gre-cls-4.png'),
  'skill-gre-cls-5': require('../assets/images/skills/skill-gre-cls-5.png'),

  // Class Skills - Rama Lanza (29)
  'skill-yar-cls-1': require('../assets/images/skills/skill-yar-cls-1.png'),
  'skill-yar-cls-2': require('../assets/images/skills/skill-yar-cls-2.png'),
  'skill-yar-cls-3': require('../assets/images/skills/skill-yar-cls-3.png'),
  'skill-yar-cls-4': require('../assets/images/skills/skill-yar-cls-4.png'),
  'skill-kib-cls-1': require('../assets/images/skills/skill-kib-cls-1.png'),
  'skill-kib-cls-2': require('../assets/images/skills/skill-kib-cls-2.png'),
  'skill-kib-cls-3': require('../assets/images/skills/skill-kib-cls-3.png'),
  'skill-kib-cls-4': require('../assets/images/skills/skill-kib-cls-4.png'),
  'skill-pie-cls-1': require('../assets/images/skills/skill-pie-cls-1.png'),
  'skill-pie-cls-2': require('../assets/images/skills/skill-pie-cls-2.png'),
  'skill-pie-cls-3': require('../assets/images/skills/skill-pie-cls-3.png'),
  'skill-pie-cls-4': require('../assets/images/skills/skill-pie-cls-4.png'),
  'skill-cns-cls-1': require('../assets/images/skills/skill-cns-cls-1.png'),
  'skill-cns-cls-2': require('../assets/images/skills/skill-cns-cls-2.png'),
  'skill-cns-cls-3': require('../assets/images/skills/skill-cns-cls-3.png'),
  'skill-cns-cls-4': require('../assets/images/skills/skill-cns-cls-4.png'),
  'skill-pyo-cls-1': require('../assets/images/skills/skill-pyo-cls-1.png'),
  'skill-pyo-cls-2': require('../assets/images/skills/skill-pyo-cls-2.png'),
  'skill-pyo-cls-3': require('../assets/images/skills/skill-pyo-cls-3.png'),
  'skill-pyo-cls-4': require('../assets/images/skills/skill-pyo-cls-4.png'),
  'skill-woo-cls-1': require('../assets/images/skills/skill-woo-cls-1.png'),
  'skill-woo-cls-2': require('../assets/images/skills/skill-woo-cls-2.png'),
  'skill-woo-cls-3': require('../assets/images/skills/skill-woo-cls-3.png'),
  'skill-woo-cls-4': require('../assets/images/skills/skill-woo-cls-4.png'),
  'skill-woo-cls-5': require('../assets/images/skills/skill-woo-cls-5.png'),
  'skill-cha-cls-1': require('../assets/images/skills/skill-cha-cls-1.png'),
  'skill-cha-cls-2': require('../assets/images/skills/skill-cha-cls-2.png'),
  'skill-cha-cls-3': require('../assets/images/skills/skill-cha-cls-3.png'),
  'skill-cha-cls-4': require('../assets/images/skills/skill-cha-cls-4.png'),

  // Class Skills - Rama Arco (44)
  'skill-quickshot-2': require('../assets/images/skills/skill-quickshot-2.png'),
  'skill-quickshot-3': require('../assets/images/skills/skill-quickshot-3.png'),
  'skill-quickshot-4': require('../assets/images/skills/skill-quickshot-4.png'),
  'skill-quickshot-5': require('../assets/images/skills/skill-quickshot-5.png'),
  'skill-heave-ho-1': require('../assets/images/skills/skill-heave-ho-1.png'),
  'skill-heave-ho-2': require('../assets/images/skills/skill-heave-ho-2.png'),
  'skill-heave-ho-3': require('../assets/images/skills/skill-heave-ho-3.png'),
  'skill-heave-ho-4': require('../assets/images/skills/skill-heave-ho-4.png'),
  'skill-ice-wall': require('../assets/images/skills/skill-ice-wall.png'),
  'skill-freeze-trap': require('../assets/images/skills/skill-freeze-trap.png'),
  'skill-ice-buttress': require('../assets/images/skills/skill-ice-buttress.png'),
  'skill-health-recovery': require('../assets/images/skills/skill-health-recovery.png'),
  'skill-attack-speed-1': require('../assets/images/skills/skill-attack-speed-1.png'),
  'skill-attack-speed-2': require('../assets/images/skills/skill-attack-speed-2.png'),
  'skill-attack-speed-3': require('../assets/images/skills/skill-attack-speed-3.png'),
  'skill-attack-speed-4': require('../assets/images/skills/skill-attack-speed-4.png'),
  'skill-singe-1': require('../assets/images/skills/skill-singe-1.png'),
  'skill-singe-2': require('../assets/images/skills/skill-singe-2.png'),
  'skill-singe-3': require('../assets/images/skills/skill-singe-3.png'),
  'skill-singe-4': require('../assets/images/skills/skill-singe-4.png'),
  'skill-singe-5': require('../assets/images/skills/skill-singe-5.png'),
  'skill-volcano-1': require('../assets/images/skills/skill-volcano-1.png'),
  'skill-volcano-2': require('../assets/images/skills/skill-volcano-2.png'),
  'skill-volcano-3': require('../assets/images/skills/skill-volcano-3.png'),
  'skill-volcano-4': require('../assets/images/skills/skill-volcano-4.png'),
  'skill-volcano-5': require('../assets/images/skills/skill-volcano-5.png'),
  'skill-flash-crack-boom-1': require('../assets/images/skills/skill-flash-crack-boom-1.png'),
  'skill-flash-crack-boom-2': require('../assets/images/skills/skill-flash-crack-boom-2.png'),
  'skill-flash-crack-boom-3': require('../assets/images/skills/skill-flash-crack-boom-3.png'),
  'skill-flash-crack-boom-4': require('../assets/images/skills/skill-flash-crack-boom-4.png'),
  'skill-flash-crack-boom-5': require('../assets/images/skills/skill-flash-crack-boom-5.png'),
  'skill-darkfire': require('../assets/images/skills/skill-darkfire.png'),
  'skill-thunderific': require('../assets/images/skills/skill-thunderific.png'),
  'skill-nova-nova': require('../assets/images/skills/skill-nova-nova.png'),
  'skill-venomist': require('../assets/images/skills/skill-venomist.png'),
  'skill-catnap': require('../assets/images/skills/skill-catnap.png'),
  'skill-flame-on': require('../assets/images/skills/skill-flame-on.png'),
  'skill-poison-panic': require('../assets/images/skills/skill-poison-panic.png'),
  'skill-doom-shroom': require('../assets/images/skills/skill-doom-shroom.png'),
  'skill-cannon-skillz': require('../assets/images/skills/skill-cannon-skillz.png'),
  'skill-scattershot-skillz': require('../assets/images/skills/skill-scattershot-skillz.png'),
  'skill-laser-skillz': require('../assets/images/skills/skill-laser-skillz.png'),
  'skill-artillery-skillz': require('../assets/images/skills/skill-artillery-skillz.png'),
  'skill-incendiary-skillz': require('../assets/images/skills/skill-incendiary-skillz.png'),


  // Items - Taterazay-Class Weapons (9 Categories)
  'item-sword-sword': require('../assets/images/items/sword/item-sword-sword.png'),
  'item-sword-flame-sword': require('../assets/images/items/sword/item-sword-flame-sword.png'),
  'item-sword-ice-sword': require('../assets/images/items/sword/item-sword-ice-sword.png'),
  'item-sword-sleepy-sword': require('../assets/images/items/sword/item-sword-sleepy-sword.png'),
  'item-sword-drigonlay': require('../assets/images/items/sword/item-sword-drigonlay.png'),
  'item-sword-flangil': require('../assets/images/items/sword/item-sword-flangil.png'),
  'item-sword-castram': require('../assets/images/items/sword/item-sword-castram.png'),
  'item-sword-fendus': require('../assets/images/items/sword/item-sword-fendus.png'),
  'item-sword-tatepon-sword': require('../assets/images/items/sword/item-sword-tatepon-sword.png'),

  'item-blade-blade': require('../assets/images/items/blade/item-blade-blade.png'),
  'item-blade-lightning-blade': require('../assets/images/items/blade/item-blade-lightning-blade.png'),
  'item-blade-critical-blade': require('../assets/images/items/blade/item-blade-critical-blade.png'),
  'item-blade-tsuyugiri': require('../assets/images/items/blade/item-blade-tsuyugiri.png'),
  'item-blade-murapata': require('../assets/images/items/blade/item-blade-murapata.png'),
  'item-blade-blade-of-astria': require('../assets/images/items/blade/item-blade-blade-of-astria.png'),
  'item-blade-tsukigiri': require('../assets/images/items/blade/item-blade-tsukigiri.png'),

  'item-arm-arm': require('../assets/images/items/arm/item-arm-arm.png'),
  'item-arm-ice-arm': require('../assets/images/items/arm/item-arm-ice-arm.png'),
  'item-arm-repel-arm': require('../assets/images/items/arm/item-arm-repel-arm.png'),
  'item-arm-deathwringer': require('../assets/images/items/arm/item-arm-deathwringer.png'),
  'item-arm-great-golem-arm': require('../assets/images/items/arm/item-arm-great-golem-arm.png'),
  'item-arm-piringar-zingar': require('../assets/images/items/arm/item-arm-piringar-zingar.png'),
  'item-arm-chosans-arm': require('../assets/images/items/arm/item-arm-chosans-arm.png'),
  'item-arm-natures-touch': require('../assets/images/items/arm/item-arm-natures-touch.png'),
  'item-arm-super-megadogu-arm': require('../assets/images/items/arm/item-arm-super-megadogu-arm.png'),

  'item-dagger-dagger': require('../assets/images/items/dagger/item-dagger-dagger.png'),
  'item-dagger-critical-dagger': require('../assets/images/items/dagger/item-dagger-critical-dagger.png'),
  'item-dagger-sleepy-dagger': require('../assets/images/items/dagger/item-dagger-sleepy-dagger.png'),
  'item-dagger-crablessa': require('../assets/images/items/dagger/item-dagger-crablessa.png'),
  'item-dagger-feisho': require('../assets/images/items/dagger/item-dagger-feisho.png'),
  'item-dagger-krauser': require('../assets/images/items/dagger/item-dagger-krauser.png'),

  'item-shiv-shiv': require('../assets/images/items/shiv/item-shiv-shiv.png'),
  'item-shiv-poison-shiv': require('../assets/images/items/shiv/item-shiv-poison-shiv.png'),
  'item-shiv-heltopays-kiss': require('../assets/images/items/shiv/item-shiv-heltopays-kiss.png'),
  'item-shiv-goliamons-shiv': require('../assets/images/items/shiv/item-shiv-goliamons-shiv.png'),
  'item-shiv-holymadda-shiv': require('../assets/images/items/shiv/item-shiv-holymadda-shiv.png'),
  'item-shiv-pain-of-pentavus': require('../assets/images/items/shiv/item-shiv-pain-of-pentavus.png'),

  'item-greatsword-greatsword': require('../assets/images/items/greatsword/item-greatsword-greatsword.png'),
  'item-greatsword-critical-greatsword': require('../assets/images/items/greatsword/item-greatsword-critical-greatsword.png'),
  'item-greatsword-ice-greatsword': require('../assets/images/items/greatsword/item-greatsword-ice-greatsword.png'),
  'item-greatsword-quagar': require('../assets/images/items/greatsword/item-greatsword-quagar.png'),
  'item-greatsword-excalipon': require('../assets/images/items/greatsword/item-greatsword-excalipon.png'),
  'item-greatsword-serberker': require('../assets/images/items/greatsword/item-greatsword-serberker.png'),
  'item-greatsword-caladbong': require('../assets/images/items/greatsword/item-greatsword-caladbong.png'),

  'item-greatblade-greatblade': require('../assets/images/items/greatblade/item-greatblade-greatblade.png'),
  'item-greatblade-flame-greatblade': require('../assets/images/items/greatblade/item-greatblade-flame-greatblade.png'),
  'item-greatblade-mono-hoshibo': require('../assets/images/items/greatblade/item-greatblade-mono-hoshibo.png'),
  'item-greatblade-onigiris-greatblade': require('../assets/images/items/greatblade/item-greatblade-onigiris-greatblade.png'),
  'item-greatblade-murasamune': require('../assets/images/items/greatblade/item-greatblade-murasamune.png'),
  'item-greatblade-kusanakin': require('../assets/images/items/greatblade/item-greatblade-kusanakin.png'),

  'item-axe-axe': require('../assets/images/items/axe/item-axe-axe.png'),
  'item-axe-stagger-axe': require('../assets/images/items/axe/item-axe-stagger-axe.png'),
  'item-axe-poison-axe': require('../assets/images/items/axe/item-axe-poison-axe.png'),
  'item-axe-hilkingas-chillaxe': require('../assets/images/items/axe/item-axe-hilkingas-chillaxe.png'),
  'item-axe-susurapon': require('../assets/images/items/axe/item-axe-susurapon.png'),
  'item-axe-axe-of-hanboon': require('../assets/images/items/axe/item-axe-axe-of-hanboon.png'),
  'item-axe-bumpalion-axe': require('../assets/images/items/axe/item-axe-bumpalion-axe.png'),

  'item-club-club': require('../assets/images/items/club/item-club-club.png'),
  'item-club-lightning-club': require('../assets/images/items/club/item-club-lightning-club.png'),
  'item-club-dreamweaver': require('../assets/images/items/club/item-club-dreamweaver.png'),
  'item-club-genmaru': require('../assets/images/items/club/item-club-genmaru.png'),
  'item-club-mjollnir': require('../assets/images/items/club/item-club-mjollnir.png'),
  'item-club-thor': require('../assets/images/items/club/item-club-thor.png'),
  'item-club-humthors-harm': require('../assets/images/items/club/item-club-humthors-harm.png'),

  // Items - Yarida-Class Weapons (3 Categories)
  'item-spear-spear': require('../assets/images/items/spear/item-spear-spear.png'),
  'item-spear-flame-spear': require('../assets/images/items/spear/item-spear-flame-spear.png'),
  'item-spear-critical-spear': require('../assets/images/items/spear/item-spear-critical-spear.png'),
  'item-spear-palkyrias-flight': require('../assets/images/items/spear/item-spear-palkyrias-flight.png'),
  'item-spear-poseipons-trident': require('../assets/images/items/spear/item-spear-poseipons-trident.png'),
  'item-spear-dokaknels-fang': require('../assets/images/items/spear/item-spear-dokaknels-fang.png'),
  'item-spear-yaripons-spear': require('../assets/images/items/spear/item-spear-yaripons-spear.png'),

  'item-pike-pike': require('../assets/images/items/pike/item-pike-pike.png'),
  'item-pike-ice-pike': require('../assets/images/items/pike/item-pike-ice-pike.png'),
  'item-pike-stagger-pike': require('../assets/images/items/pike/item-pike-stagger-pike.png'),
  'item-pike-goldora': require('../assets/images/items/pike/item-pike-goldora.png'),
  'item-pike-pointidon': require('../assets/images/items/pike/item-pike-pointidon.png'),
  'item-pike-super-cedar-log': require('../assets/images/items/pike/item-pike-super-cedar-log.png'),
  'item-pike-lance-of-asuwish': require('../assets/images/items/pike/item-pike-lance-of-asuwish.png'),

  'item-halberd-halberd': require('../assets/images/items/halberd/item-halberd-halberd.png'),
  'item-halberd-fire-lance': require('../assets/images/items/halberd/item-halberd-fire-lance.png'),
  'item-halberd-ice-lance': require('../assets/images/items/halberd/item-halberd-ice-lance.png'),
  'item-halberd-stagger-lance': require('../assets/images/items/halberd/item-halberd-stagger-lance.png'),
  'item-halberd-romulus-halberd': require('../assets/images/items/halberd/item-halberd-romulus-halberd.png'),
  'item-halberd-battachin': require('../assets/images/items/halberd/item-halberd-battachin.png'),
  'item-halberd-murakumon': require('../assets/images/items/halberd/item-halberd-murakumon.png'),
  'item-halberd-gugnir': require('../assets/images/items/halberd/item-halberd-gugnir.png'),
  'item-halberd-hotenpons-halberd': require('../assets/images/items/halberd/item-halberd-hotenpons-halberd.png'),

  // Items - Yumiyacha-Class Weapons (11 Categories)
  'item-bow-bow': require('../assets/images/items/bow/item-bow-bow.png'),
  'item-bow-flame-bow': require('../assets/images/items/bow/item-bow-flame-bow.png'),
  'item-bow-sleepy-bow': require('../assets/images/items/bow/item-bow-sleepy-bow.png'),
  'item-bow-bow-of-apollopon': require('../assets/images/items/bow/item-bow-bow-of-apollopon.png'),
  'item-bow-yamibashiri': require('../assets/images/items/bow/item-bow-yamibashiri.png'),
  'item-bow-raijinpons-bow': require('../assets/images/items/bow/item-bow-raijinpons-bow.png'),
  'item-bow-yumipons-bow': require('../assets/images/items/bow/item-bow-yumipons-bow.png'),

  'item-longbow-longbow': require('../assets/images/items/longbow/item-longbow-longbow.png'),
  'item-longbow-stagger-longbow': require('../assets/images/items/longbow/item-longbow-stagger-longbow.png'),
  'item-longbow-crossbow-of-faible': require('../assets/images/items/longbow/item-longbow-crossbow-of-faible.png'),
  'item-longbow-krakabom-crossbow': require('../assets/images/items/longbow/item-longbow-krakabom-crossbow.png'),
  'item-longbow-yoichiro': require('../assets/images/items/longbow/item-longbow-yoichiro.png'),
  'item-longbow-goweecha-gun': require('../assets/images/items/longbow/item-longbow-goweecha-gun.png'),

  'item-crossbow-crossbow': require('../assets/images/items/crossbow/item-crossbow-crossbow.png'),
  'item-crossbow-ice-crossbow': require('../assets/images/items/crossbow/item-crossbow-ice-crossbow.png'),
  'item-crossbow-repel-crossbow': require('../assets/images/items/crossbow/item-crossbow-repel-crossbow.png'),
  'item-crossbow-the-machinator': require('../assets/images/items/crossbow/item-crossbow-the-machinator.png'),
  'item-crossbow-illiamtels-overture': require('../assets/images/items/crossbow/item-crossbow-illiamtels-overture.png'),
  'item-crossbow-teskatori-shooter': require('../assets/images/items/crossbow/item-crossbow-teskatori-shooter.png'),
  'item-crossbow-dekiramoss-crossbow': require('../assets/images/items/crossbow/item-crossbow-dekiramoss-crossbow.png'),

  'item-horn-horn': require('../assets/images/items/horn/item-horn-horn.png'),
  'item-horn-ice-horn': require('../assets/images/items/horn/item-horn-ice-horn.png'),
  'item-horn-flame-horn': require('../assets/images/items/horn/item-horn-flame-horn.png'),
  'item-horn-healixir-tuba': require('../assets/images/items/horn/item-horn-healixir-tuba.png'),
  'item-horn-dragonap-tuba': require('../assets/images/items/horn/item-horn-dragonap-tuba.png'),
  'item-horn-sonic-demonslayer': require('../assets/images/items/horn/item-horn-sonic-demonslayer.png'),
  'item-horn-bellophone': require('../assets/images/items/horn/item-horn-bellophone.png'),

  'item-longhorn-longhorn': require('../assets/images/items/longhorn/item-longhorn-longhorn.png'),
  'item-longhorn-stagger-longhorn': require('../assets/images/items/longhorn/item-longhorn-stagger-longhorn.png'),
  'item-longhorn-sleepy-longhorn': require('../assets/images/items/longhorn/item-longhorn-sleepy-longhorn.png'),
  'item-longhorn-horn-of-homugai': require('../assets/images/items/longhorn/item-longhorn-horn-of-homugai.png'),
  'item-longhorn-megaslayer': require('../assets/images/items/longhorn/item-longhorn-megaslayer.png'),
  'item-longhorn-great-howl': require('../assets/images/items/longhorn/item-longhorn-great-howl.png'),
  'item-longhorn-tuba-of-panchunan': require('../assets/images/items/longhorn/item-longhorn-tuba-of-panchunan.png'),

  'item-twinhorn-twinhorn': require('../assets/images/items/twinhorn/item-twinhorn-twinhorn.png'),
  'item-twinhorn-lightning-twinhorn': require('../assets/images/items/twinhorn/item-twinhorn-lightning-twinhorn.png'),
  'item-twinhorn-poison-twinhorn': require('../assets/images/items/twinhorn/item-twinhorn-poison-twinhorn.png'),
  'item-twinhorn-horns-of-hamlin': require('../assets/images/items/twinhorn/item-twinhorn-horns-of-hamlin.png'),
  'item-twinhorn-sirens-song': require('../assets/images/items/twinhorn/item-twinhorn-sirens-song.png'),
  'item-twinhorn-spriggans-song': require('../assets/images/items/twinhorn/item-twinhorn-spriggans-song.png'),
  'item-twinhorn-gjallarborn': require('../assets/images/items/twinhorn/item-twinhorn-gjallarborn.png'),

  'item-staff-staff': require('../assets/images/items/staff/item-staff-staff.png'),
  'item-staff-fireball-staff': require('../assets/images/items/staff/item-staff-fireball-staff.png'),
  'item-staff-firewall-staff': require('../assets/images/items/staff/item-staff-firewall-staff.png'),
  'item-staff-lightning-staff': require('../assets/images/items/staff/item-staff-lightning-staff.png'),
  'item-staff-thunderstorm-staff': require('../assets/images/items/staff/item-staff-thunderstorm-staff.png'),
  'item-staff-flamesea-staff': require('../assets/images/items/staff/item-staff-flamesea-staff.png'),
  'item-staff-jewelsword-staff': require('../assets/images/items/staff/item-staff-jewelsword-staff.png'),
  'item-staff-holymist-staff': require('../assets/images/items/staff/item-staff-holymist-staff.png'),
  'item-staff-darkvenom-staff': require('../assets/images/items/staff/item-staff-darkvenom-staff.png'),
  'item-staff-phoenix-staff': require('../assets/images/items/staff/item-staff-phoenix-staff.png'),

  'item-scepter-scepter': require('../assets/images/items/scepter/item-scepter-scepter.png'),
  'item-scepter-purity-scepter': require('../assets/images/items/scepter/item-scepter-purity-scepter.png'),
  'item-scepter-healing-scepter': require('../assets/images/items/scepter/item-scepter-healing-scepter.png'),
  'item-scepter-defense-scepter': require('../assets/images/items/scepter/item-scepter-defense-scepter.png'),
  'item-scepter-firefighter-scepter': require('../assets/images/items/scepter/item-scepter-firefighter-scepter.png'),
  'item-scepter-defrost-scepter': require('../assets/images/items/scepter/item-scepter-defrost-scepter.png'),
  'item-scepter-sleepless-scepter': require('../assets/images/items/scepter/item-scepter-sleepless-scepter.png'),
  'item-scepter-antivenom-scepter': require('../assets/images/items/scepter/item-scepter-antivenom-scepter.png'),
  'item-scepter-maelstrom-scepter': require('../assets/images/items/scepter/item-scepter-maelstrom-scepter.png'),
  'item-scepter-scepter-of-rahmon': require('../assets/images/items/scepter/item-scepter-scepter-of-rahmon.png'),

  'item-cannon-cannon': require('../assets/images/items/cannon/item-cannon-cannon.png'),
  'item-cannon-flame-cannon': require('../assets/images/items/cannon/item-cannon-flame-cannon.png'),
  'item-cannon-bonkadonk-cannon': require('../assets/images/items/cannon/item-cannon-bonkadonk-cannon.png'),
  'item-cannon-lullablight': require('../assets/images/items/cannon/item-cannon-lullablight.png'),
  'item-cannon-universatile-cannon': require('../assets/images/items/cannon/item-cannon-universatile-cannon.png'),

  'item-howitzer-howitzer': require('../assets/images/items/howitzer/item-howitzer-howitzer.png'),
  'item-howitzer-ice-howitzer': require('../assets/images/items/howitzer/item-howitzer-ice-howitzer.png'),
  'item-howitzer-euryalus': require('../assets/images/items/howitzer/item-howitzer-euryalus.png'),
  'item-howitzer-dreadmare': require('../assets/images/items/howitzer/item-howitzer-dreadmare.png'),
  'item-howitzer-eisaiho': require('../assets/images/items/howitzer/item-howitzer-eisaiho.png'),

  'item-laser-laser': require('../assets/images/items/laser/item-laser-laser.png'),
  'item-laser-critical-laser': require('../assets/images/items/laser/item-laser-critical-laser.png'),
  'item-laser-hoirenho': require('../assets/images/items/laser/item-laser-hoirenho.png'),
  'item-laser-ichigeki': require('../assets/images/items/laser/item-laser-ichigeki.png'),
  'item-laser-sunflare-laser': require('../assets/images/items/laser/item-laser-sunflare-laser.png'),

  // Items - Defensive Equipment (9 Categories)
  // Helmets
  'item-helmet-helm': require('../assets/images/items/helmet/item-helmet-helm.png'),
  'item-helmet-flame-helm': require('../assets/images/items/helmet/item-helmet-flame-helm.png'),
  'item-helmet-ice-helm': require('../assets/images/items/helmet/item-helmet-ice-helm.png'),
  'item-helmet-lightning-helm': require('../assets/images/items/helmet/item-helmet-lightning-helm.png'),
  'item-helmet-tahla-helm': require('../assets/images/items/helmet/item-helmet-tahla-helm.png'),
  'item-helmet-bunny-hood': require('../assets/images/items/helmet/item-helmet-bunny-hood.png'),
  'item-helmet-tebenos-helm': require('../assets/images/items/helmet/item-helmet-tebenos-helm.png'),
  'item-helmet-samurai-helm': require('../assets/images/items/helmet/item-helmet-samurai-helm.png'),
  'item-helmet-marumenko-helm': require('../assets/images/items/helmet/item-helmet-marumenko-helm.png'),
  'item-helmet-dolmorn-helm': require('../assets/images/items/helmet/item-helmet-dolmorn-helm.png'),

  // Shields
  'item-shield-shield': require('../assets/images/items/shield/item-shield-shield.png'),
  'item-shield-flame-shield': require('../assets/images/items/shield/item-shield-flame-shield.png'),
  'item-shield-ice-shield': require('../assets/images/items/shield/item-shield-ice-shield.png'),
  'item-shield-eyeball-shield': require('../assets/images/items/shield/item-shield-eyeball-shield.png'),
  'item-shield-stinger-shield': require('../assets/images/items/shield/item-shield-stinger-shield.png'),
  'item-shield-galapagos-shield': require('../assets/images/items/shield/item-shield-galapagos-shield.png'),
  'item-shield-octagon-shield': require('../assets/images/items/shield/item-shield-octagon-shield.png'),
  'item-shield-fireblessed-shield': require('../assets/images/items/shield/item-shield-fireblessed-shield.png'),
  'item-shield-alldemonium-shield': require('../assets/images/items/shield/item-shield-alldemonium-shield.png'),
  'item-shield-oharan-shield': require('../assets/images/items/shield/item-shield-oharan-shield.png'),

  // Greatshields
  'item-greatshield-greatshield': require('../assets/images/items/greatshield/item-greatshield-greatshield.png'),
  'item-greatshield-poison-greatshield': require('../assets/images/items/greatshield/item-greatshield-poison-greatshield.png'),
  'item-greatshield-grond-greatshield': require('../assets/images/items/greatshield/item-greatshield-grond-greatshield.png'),
  'item-greatshield-aegis': require('../assets/images/items/greatshield/item-greatshield-aegis.png'),
  'item-greatshield-tokoyomamori': require('../assets/images/items/greatshield/item-greatshield-tokoyomamori.png'),
  'item-greatshield-bacteon-greatshield': require('../assets/images/items/greatshield/item-greatshield-bacteon-greatshield.png'),
  'item-greatshield-greatshield-of-ironimo': require('../assets/images/items/greatshield/item-greatshield-greatshield-of-ironimo.png'),

  // Shoulderguards
  'item-shoulderguard-shoulderguard': require('../assets/images/items/shoulderguard/item-shoulderguard-shoulderguard.png'),
  'item-shoulderguard-flame-shoulders': require('../assets/images/items/shoulderguard/item-shoulderguard-flame-shoulders.png'),
  'item-shoulderguard-ice-shoulders': require('../assets/images/items/shoulderguard/item-shoulderguard-ice-shoulders.png'),
  'item-shoulderguard-frayolas-spaulders': require('../assets/images/items/shoulderguard/item-shoulderguard-frayolas-spaulders.png'),
  'item-shoulderguard-lonestars': require('../assets/images/items/shoulderguard/item-shoulderguard-lonestars.png'),
  'item-shoulderguard-crono-riggers': require('../assets/images/items/shoulderguard/item-shoulderguard-crono-riggers.png'),
  'item-shoulderguard-gydeens-shoulders': require('../assets/images/items/shoulderguard/item-shoulderguard-gydeens-shoulders.png'),

  // Capes
  'item-cape-cape': require('../assets/images/items/cape/item-cape-cape.png'),
  'item-cape-flame-cape': require('../assets/images/items/cape/item-cape-flame-cape.png'),
  'item-cape-ice-cape': require('../assets/images/items/cape/item-cape-ice-cape.png'),
  'item-cape-cape-of-ulysses': require('../assets/images/items/cape/item-cape-cape-of-ulysses.png'),
  'item-cape-frejas-cape': require('../assets/images/items/cape/item-cape-frejas-cape.png'),
  'item-cape-vamp-cloak': require('../assets/images/items/cape/item-cape-vamp-cloak.png'),
  'item-cape-nemean-cloak': require('../assets/images/items/cape/item-cape-nemean-cloak.png'),

  // Shoes
  'item-shoe-shoes': require('../assets/images/items/shoe/item-shoe-shoes.png'),
  'item-shoe-flame-boots': require('../assets/images/items/shoe/item-shoe-flame-boots.png'),
  'item-shoe-wide-awake-boots': require('../assets/images/items/shoe/item-shoe-wide-awake-boots.png'),
  'item-shoe-moonwalkers': require('../assets/images/items/shoe/item-shoe-moonwalkers.png'),
  'item-shoe-alarium-stompers': require('../assets/images/items/shoe/item-shoe-alarium-stompers.png'),
  'item-shoe-lilith-shoes': require('../assets/images/items/shoe/item-shoe-lilith-shoes.png'),
  'item-shoe-hermerossas-sandals': require('../assets/images/items/shoe/item-shoe-hermerossas-sandals.png'),

  // Horses
  'item-horse-horse': require('../assets/images/items/horse/item-horse-horse.png'),
  'item-horse-flame-horse': require('../assets/images/items/horse/item-horse-flame-horse.png'),
  'item-horse-sibericus-the-frosty': require('../assets/images/items/horse/item-horse-sibericus-the-frosty.png'),
  'item-horse-bullgam-the-bully': require('../assets/images/items/horse/item-horse-bullgam-the-bully.png'),
  'item-horse-ponbiscuit': require('../assets/images/items/horse/item-horse-ponbiscuit.png'),
  'item-horse-halcypon': require('../assets/images/items/horse/item-horse-halcypon.png'),

  // Warhorses
  'item-warhorse-warhorse': require('../assets/images/items/warhorse/item-warhorse-warhorse.png'),
  'item-warhorse-ice-warhorse': require('../assets/images/items/warhorse/item-warhorse-ice-warhorse.png'),
  'item-warhorse-poison-warhorse': require('../assets/images/items/warhorse/item-warhorse-poison-warhorse.png'),
  'item-warhorse-deep-impact': require('../assets/images/items/warhorse/item-warhorse-deep-impact.png'),
  'item-warhorse-kotenho-the-king': require('../assets/images/items/warhorse/item-warhorse-kotenho-the-king.png'),
  'item-warhorse-ponteo-the-victorious': require('../assets/images/items/warhorse/item-warhorse-ponteo-the-victorious.png'),
  'item-warhorse-apabao-the-absolute': require('../assets/images/items/warhorse/item-warhorse-apabao-the-absolute.png'),

  // Chariots
  'item-chariot-chariot': require('../assets/images/items/chariot/item-chariot-chariot.png'),
  'item-chariot-ice-chariot': require('../assets/images/items/chariot/item-chariot-ice-chariot.png'),
  'item-chariot-the-silencer': require('../assets/images/items/chariot/item-chariot-the-silencer.png'),
  'item-chariot-ruemelter': require('../assets/images/items/chariot/item-chariot-ruemelter.png'),
  'item-chariot-silver-murzephone': require('../assets/images/items/chariot/item-chariot-silver-murzephone.png'),
  'item-chariot-chariot-of-light': require('../assets/images/items/chariot/item-chariot-chariot-of-light.png'),
  'item-chariot-deedsarus-darktank': require('../assets/images/items/chariot/item-chariot-deedsarus-darktank.png'),
  'item-chariot-gargan-war-machine': require('../assets/images/items/chariot/item-chariot-gargan-war-machine.png'),

  // Nuevos ítems sincronizados desde Patapon Wiki
  'item-sword-the-butcher': require('../assets/images/items/sword/item-sword-the-butcher.png'),
  'item-arm-sleepy-arm': require('../assets/images/items/arm/item-arm-sleepy-arm.png'),
  'item-greatblade-sleepy-greatblade': require('../assets/images/items/greatblade/item-greatblade-sleepy-greatblade.png'),
  'item-spear-repel-spear': require('../assets/images/items/spear/item-spear-repel-spear.png'),
  'item-spear-gesundbeit': require('../assets/images/items/spear/item-spear-gesundbeit.png'),
  'item-spear-yumspar': require('../assets/images/items/spear/item-spear-yumspar.png'),
  'item-halberd-incensar': require('../assets/images/items/halberd/item-halberd-incensar.png'),
  'item-longbow-poison-longbow': require('../assets/images/items/longbow/item-longbow-poison-longbow.png'),
  'item-helmet-shubaba-gale-helm': require('../assets/images/items/helmet/item-helmet-shubaba-gale-helm.png'),
  'item-helmet-malevolent-uramus-helm': require('../assets/images/items/helmet/item-helmet-malevolent-uramus-helm.png'),
  'item-helmet-bald-cap': require('../assets/images/items/helmet/item-helmet-bald-cap.png'),
  'item-helmet-clown-helm': require('../assets/images/items/helmet/item-helmet-clown-helm.png'),
  'item-helmet-otherworld-jupiter-head': require('../assets/images/items/helmet/item-helmet-otherworld-jupiter-head.png'),
  'item-helmet-gero-helm-of-valor': require('../assets/images/items/helmet/item-helmet-gero-helm-of-valor.png'),
  'item-helmet-straw-boing-helm': require('../assets/images/items/helmet/item-helmet-straw-boing-helm.png'),
  'item-helmet-thief-jirokichi-helm': require('../assets/images/items/helmet/item-helmet-thief-jirokichi-helm.png'),
  'item-helmet-masamune-helm': require('../assets/images/items/helmet/item-helmet-masamune-helm.png'),
  'item-helmet-karib-rampage-helm': require('../assets/images/items/helmet/item-helmet-karib-rampage-helm.png'),
  'item-helmet-marina-sea-helm': require('../assets/images/items/helmet/item-helmet-marina-sea-helm.png'),
  'item-horse-wide-awake-horse': require('../assets/images/items/horse/item-horse-wide-awake-horse.png'),
  'item-chariot-flame-chariot': require('../assets/images/items/chariot/item-chariot-flame-chariot.png'),
  'item-chariot-critical-chariot': require('../assets/images/items/chariot/item-chariot-critical-chariot.png'),
};

/**
 * Obtiene la fuente de la imagen si está activa, o null si está en modo fallback.
 */
export function getAssetSource(key: string): ImageSourcePropType | null {
  return ASSET_MAP[key] ?? null;
}

/**
 * Obtiene la ruta relativa completa del archivo esperado para la clave dada.
 */
export function getAssetFilePath(key: string): string {
  if (ASSET_FILE_PATHS[key]) {
    return ASSET_FILE_PATHS[key];
  }
  if (key.startsWith('skill-')) {
    return `assets/images/skills/${key}.png`;
  }
  if (key.startsWith('item-')) {
    return `assets/images/items/${key}.png`;
  }
  return `assets/images/${key}.png`;
}

/**
 * Obtiene el nombre del archivo esperado para la clave dada.
 */
export function getExpectedFileName(key: string): string {
  const path = getAssetFilePath(key);
  const parts = path.split('/');
  return parts[parts.length - 1];
}
