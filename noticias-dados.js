'use strict';
// Links públicos. Datas de publicação e datas de agenda têm campos distintos.
const goNewsSources={
 smc:['Portal Cultural · SMC','agenda','https://cultura.goias.go.gov.br/agenda'],
 sesc:['Sesc Goiás · Cine Teatro São Joaquim','agenda','https://www.sescgo.com.br/noticias/cine-teatro-sao-joaquim-tera-programacao-especial-com-artistas-goianos-e-atracoes-nacionais-e-internacionais/'],
 cora:['Museu Casa de Cora Coralina','museus','https://museucoracoralina.com.br/'],
 muban:['Museu das Bandeiras · Ibram','museus','https://www.gov.br/museus/pt-br/assuntos/museus-ibram/museu-das-bandeiras'],
 boas:['Museu de Arte Sacra da Boa Morte','museus','https://cadastro.museus.gov.br/museus/museu-de-arte-sacra-da-boa-morte/'],
 secult:['Secult Goiás','agenda','https://goias.gov.br/cultura/'],
 ufg:['UFG · Câmpus Goiás','ies','https://goias.ufg.br/'],
 ueg:['UEG · Câmpus Cora Coralina','ies','https://www.ueg.br/campuscoracoralina/MenuInicio.html'],
 ifg:['IFG · Câmpus Cidade de Goiás','ies','https://www.ifg.edu.br/ultimas-noticias-campus-cidade-de-goias'],
 nova:['Jornal e Rádio Nova Fogaréu','local','https://novafogareu.com.br/noticias/'],
 vila:['Rádio Vila Boa FM 87,9','local','https://www.vilaboafm.com/news'],
 opcao:['Jornal Opção','imprensa','https://www.jornalopcao.com.br/cultura/'],
 ebc:['Radioagência Nacional · EBC','imprensa','https://agenciabrasil.ebc.com.br/radioagencia-nacional'],
 dm:['Diário da Manhã','imprensa','https://www.dm.com.br/entretenimento/'],
 turismo:['Jornal Goiás Turismo','indep','https://www.jornalgoiasturismo.com.br/'],
 arroz:['Arroz de Fyesta','indep','https://www.arrozdefyesta.net/'],
 viajandar:['Viajandar','indep','https://www.viajandar.com.br/blog/cidade-de-goias-centro-historico-dois-dias']
};
const goNewsSeed=[
 ['opcao','opiniao','2026-12-01','Tricentenário: como preservar e abrir espaço para o futuro?','Na coluna Bolha, Herbert Moraes põe em debate as escolhas da Cidade de Goiás entre memória, desenvolvimento e os próximos 300 anos.','https://www.jornalopcao.com.br/colunas-e-blogs/bolha/o-que-se-pode-esperar-depois-de-300-anos-de-historia-em-goias-so-o-passado-importa-901541/',['patrimonio','economia']],
 ['sesc','noticia','2026-11-30','Dezembro no Cine Teatro São Joaquim','O Sesc reúne cinema, música e teatro em uma programação que inclui o filme Leodegária, um sarau inspirado em Brecht e espetáculos de artistas goianos.',null,['literatura','artes']],
 ['turismo','noticia','2026-11-24','Rota Gastronômica reúne cozinha, turismo e música em Vila Boa','O jornal detalha a passagem do circuito pela Cidade de Goiás de 26 a 29 de novembro, com programação culinária e musical.','https://www.jornalgoiasturismo.com.br/2026/11/cidade-de-goias-recebe-rota.html',['economia','artes']],
 ['ebc','noticia','2026-11-23','Um jogo transforma Vila Boa em uma viagem no tempo','A Radioagência Nacional apresenta o projeto de um jogo sobre o patrimônio vilaboense em versões de tabuleiro e celular, desenvolvido com participação da UFG.','https://agenciabrasil.ebc.com.br/radioagencia-nacional/cultura/audio/2026-11/jogo-resgata-historia-e-cultura-da-cidade-de-goias',['patrimonio','educacao','economia']],
 ['ufg','noticia','2026-11-03','Goyaz: um jogo que transforma o centro histórico em museu interativo','A professora Ariane Borges, da UFG, desenvolveu versões digital e de tabuleiro para explorar o patrimônio e a cultura local. A reportagem descreve o projeto; não oferece download.','https://jornalufg.ufg.br/noticia/jogo-transforma-centro-historico-da-cidade-de-goias-em-museu-interativo',['patrimonio','educacao','economia']],
 ['nova','noticia','2026-11-16','Nova Fogaréu: a edição de novembro','A edição reúne o debate sobre o Plano Diretor, a restauração da igreja de Buenolândia e uma agenda de música e gastronomia.','https://novafogareu.com.br/ja-esta-em-circulacao-a-edicao-de-novembro-do-jornal-nova-fogareu/',['patrimonio','economia']],
 ['ufg','noticia',null,'De Outras Casas da Ponte: estudantes imaginam novos usos para o patrimônio','A exposição no Instituto Biapó reuniu propostas de Arquitetura e Urbanismo da UFG para adaptar edificações históricas a novos usos. A mostra encerrou em novembro.','https://goias.ufg.br/n/205508-exposicao-de-outras-casas-da-ponte-propoe-novos-olhares-sobre-o-patrimonio-historico-da-cidade-de-goias',['patrimonio','educacao','economia']],
 ['ueg','noticia','2026-06-13','I Mostra Latino-Americana de Cinema','Registro do Câmpus Cora Coralina sobre a mostra de cinema.','https://www.ueg.br/campuscoracoralina/noticia/73171_i_mostra_latino_americana_de_cinema',['artes','educacao']],
 ['ifg','noticia',null,'IFG Cidade de Goiás participa de Cátedra UNESCO','O câmpus noticia a participação do NEABI Nuances na Cátedra de Saberes Patrimoniais, Biodiversidade e Cidadania.','https://www.ifg.edu.br/eventos-realizados-campus-goiania/130-ifg/campus/cidade-de-goias/noticias-campus-cidade-de-goias/47915-ifg-campus-cidade-de-goias-com-neabinuances-e-membro-de-catedra-unesco-em-saberes-patrimoniais-biodiversidade-e-cidadania-inaugurada-na-ufg',['patrimonio','educacao']],
 ['vila','noticia','2026-01-27','Ilù Ayò e a cultura afro-brasileira na Cidade de Goiás','A Vila Boa FM conta a trajetória do bloco ligado à extensão do IFG, à música e à formação artística comunitária. A matéria está na página de notícias da rádio.',null,['artes','educacao','comunidade']],
 ['viajandar','guia',null,'Centro histórico a pé: entre a Casa de Cora, museus e praças','Um roteiro independente pela cidade. Confirme os horários de visita diretamente com os museus.',null,['patrimonio','economia']],
 ['cora','guia',null,'Museu Casa de Cora Coralina','Consulte informações de visita, novidades e atividades diretamente no canal do museu.',null,['literatura','patrimonio']],
 ['muban','guia',null,'Museu das Bandeiras','Página oficial com informações de visitação, exposições e canais de atendimento.',null,['patrimonio']],
 ['boas','guia',null,'Museu de Arte Sacra da Boa Morte','Ficha institucional no MuseusBr. Confirme abertura e condições de visita no canal do museu antes de ir.',null,['patrimonio']],
 ['sesc','evento','2026-12-05','Jura-me: Dois Olhares sobre o Cerrado','Juraildes da Cruz e Maria Eugênia se apresentam às 20h no Cine Teatro São Joaquim.',null,['artes','economia']],
 ['sesc','evento','2026-12-06','O Homem Vivo','Sarau inspirado em Bertolt Brecht, às 19h no Cine Teatro São Joaquim.',null,['literatura','artes']],
 ['sesc','evento','2026-12-12','Leodegária na tela','Sessão do filme de Vanessa Gouveia sobre a juventude de Leodegária de Jesus, às 19h no Cine Teatro São Joaquim.',null,['literatura','artes']],
 ['sesc','evento','2026-12-12','Produção vilaboense na feira de artesanato em Goiânia','No Sesc Centro, em Goiânia, o coletivo Mulheres Coralinas e o artesão Danilo Mota expõem das 9h às 17h. É uma atividade fora da Cidade de Goiás, com produção da cidade.','https://www.sescgo.com.br/eventos/feira-de-artesanato-e-arte-popular-6/',['economia','artes']],
 ['sesc','evento','2026-12-17','Videodanza ABC','Às 20h, o Cine Teatro recebe a mostra Argentina–Brasil–Cuba, com a artista cubana Amanda Vázquez.',null,['artes','economia']],
 ['sesc','evento','2026-12-21','Inventando Moda','A Cia. Boca do Lixo leva o espetáculo ao Cine Teatro São Joaquim, às 16h.',null,['artes','comunidade']]
];
// APIs públicas de editoras. Apenas metadados, sem reproduzir texto de matérias.
const goNewsFeeds={
 nova:['https://novafogareu.com.br/wp-json/wp/v2/posts','', ['novafogareu.com.br','www.novafogareu.com.br']]
};
