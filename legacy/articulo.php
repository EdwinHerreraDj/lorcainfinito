<?php
// Verificar que hay un ID
$id = isset($_GET['id']) ? intval($_GET['id']) : 0;

if ($id <= 0) {
    header("Location: /404.html");
    exit;
}

// Consumir el artículo desde la API Laravel
$apiUrl = "http://127.0.0.1:8000/api/articulos/" . $id;
$response = file_get_contents($apiUrl);
$articulo = json_decode($response, true);

// Validar existencia
if (!$articulo || isset($articulo['error'])) {
    echo "Artículo no encontrado.";
    exit;
}

// Datos útiles
$titulo = htmlspecialchars($articulo['titulo']);
$fecha = date('d/m/Y', strtotime($articulo['created_at']));
$contenido = $articulo['contenido']; 
$imagen = "http://127.0.0.1:8000/storage/" . $articulo['imagen_url'];
$alt = htmlspecialchars($articulo['alt']);
?>



<!DOCTYPE html>

<html lang="es">
	<head>

		<!-- Title -->
		<title>Articulos | Lorca Infinito</title>

		<!-- Meta -->
		<meta charset="utf-8">
		<meta name="description" content="Descubre Lorca Infinito, una exposición única en el Palacio de los Olvidados en Granada. Ilustraciones digitales que reviven la vida y los poemas de Federico García Lorca, fusionando arte y poesía en un espacio inolvidable.">
		<meta name="author" content="themetorium.net">

		<!-- Mobile Meta -->
		<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">

		<!-- Favicon (http://www.favicon-generator.org/) -->
		<link rel="shortcut icon" href="favicon.ico" type="image/x-icon">
		<link rel="icon" href="favicon.ico" type="image/x-icon">

		<!-- Your Google Analytics code goes here! -->

		<!-- Google fonts (https://www.google.com/fonts) -->
		<link rel="preconnect" href="https://fonts.gstatic.com">
		<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet"> <!-- Body font -->
		<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@200;300;400;500;600;700;900&display=swap" rel="stylesheet"> <!-- Secondary/Alter font -->

		<!-- Libs and Plugins CSS -->
		<link rel="stylesheet" href="assets/vendor/normalize/normalize.min.css"> <!-- Normalize CSS (https://necolas.github.io/normalize.css/) -->
		<link rel="stylesheet" href="assets/vendor/fontawesome/css/fontawesome-all.min.css"> <!-- Font Icons CSS (https://fontawesome.com) Free version! -->
		<link rel="stylesheet" href="assets/vendor/swiper/css/swiper-bundle.min.css"> <!-- Swiper CSS (https://swiperjs.com/) -->
		<link rel="stylesheet" href="assets/vendor/lightgallery/css/lightgallery.min.css"> <!-- lightGallery CSS (http://sachinchoolur.github.io/lightGallery) -->

		<!-- Template master CSS -->
		<link rel="stylesheet" href="assets/css/helper.css">
		<link rel="stylesheet" href="assets/css/theme.css">

	</head>

	<body id="body" class="tt-transition tt-boxed tt-smooth-scroll tt-magic-cursor">


		<!-- *************************************
		*********** Begin body inner ************* 
		************************************** -->
		<main id="body-inner">

			<!-- Begin page transition (do not remove!!!) 
			=========================== -->
			<div id="page-transition">
				<div class="ptr-overlay"></div>
				<div class="ptr-preloader">
					<div class="ptr-prel-content">
						<!-- Hint: You may need to change the img height and opacity to match your logo type. You can do this from the "theme.css" file (find: ".ptr-prel-image"). -->
						<img src="assets/img/logo-light.png" class="ptr-prel-image tt-logo-light" alt="Logo">
					</div> <!-- /.ptr-prel-content -->
				</div> <!-- /.ptr-preloader -->
			</div>
			<!-- End page transition -->

			<!-- Begin magic cursor 
			======================== -->
			<div id="magic-cursor">
				<div id="ball"></div>
			</div>
			<!-- End magic cursor -->

			<!-- Begin noise background -->
			<div class="bg-noise"></div>
			<!-- End noise background -->


			<!-- *****************************************
			*********** Begin scroll container *********** 
			****************************************** -->
			<div id="scroll-container"> 
				
				<!-- ===================
				///// Begin header /////
				========================
				* Use class "tt-header-fixed" to set header to fixed position.
				-->
				<div id="menu"></div>
				<!-- End header -->

				
				<!-- *************************************
				*********** Begin content wrap *********** 
				************************************** -->
				<div id="content-wrap">

					<div id="page-header" class="ph-full ph-cap-sm ph-center ph-bg-image ph-image-shadow ph-image-cover-6 ph-content-parallax">
						<div class="page-header-inner tt-wrap max-width-1400">

							<!-- Begin page header image 
							============================= -->
							<div class="ph-image">
								<div class="ph-image-inner">
									<img src="<?= $imagen ?>" alt="Image">
								</div>
							</div>
							<!-- End page header image -->

							<!-- Begin page header caption
							=============================== 
							Use class "max-width-*" to set caption max width if needed. For example "max-width-1000". More info about helper classes can be found in the file "helper.css".
							-->
							<div class="ph-caption">
								<div class="ph-categories ph-appear">
									<a href="blog-archive.html" class="ph-category">Lorquiario</a>
									<!-- <a href="blog-archive.html" class="ph-category">Uncategorized</a> -->
								</div> <!-- /.ph-categories -->

								<h2 class="ph-caption-title ph-appear"><?= $titulo ?></h2> <!-- You can use <br class="hide-from-lg"> to break a text line if needed -->

								<div class="ph-meta ph-appear">
									<span class="ph-meta-published"><?= $fecha ?> </span>
									<span class="ph-meta-posted-by">| Lorca Infinito</span>
								</div> <!-- /.ph-meta -->
							</div> 
							<!-- End page header caption -->

						</div> <!-- /.page-header-inner -->

						<!-- Begin scroll down circle (you can change "data-offset" to set scroll top offset) 
						============================== -->
						<a href="#page-content" class="scroll-down-circle" data-offset="30">
							<div class="sdc-inner ph-appear">
								<div class="sdc-icon"><i class="fas fa-chevron-down"></i></div>
								<svg viewBox="0 0 500 500">
									<defs>
										<path d="M50,250c0-110.5,89.5-200,200-200s200,89.5,200,200s-89.5,200-200,200S50,360.5,50,250" id="textcircle"></path>
									</defs>
									<text dy="30">
										<textPath xlink:href="#textcircle">Lorca Lorca - Lorca Lorca -</textPath>
									</text>
								</svg>
							</div> <!-- /.sdc-inner -->
						</a>
						<!-- End scroll down circle -->

						<!-- Begin made with love 
						========================== -->
						<div class="made-with-love ph-appear">
							<div class="mwl-inner">
								<div class="mwl-text">Lorca Infinito</div>
								<div class="mwl-icon"><i class="far fa-heart"></i></div>
							</div>
						</div>
						<!-- End made with love -->

						<!-- Begin page header share (share buttons are for design purposes only!) 
						============================= -->
						<div class="ph-share">
							<div class="ph-share-trigger ph-appear">
								<div class="ph-share-text">Síguenos</div>
								<div class="ph-share-icon magnetic-item"><i class="fas fa-share-alt"></i></div>
							</div> <!-- /.ph-share-trigger -->

							<div class="ph-share-content">
								<div class="ph-share-close cursor-close"><div class="bg-noise"></div></div>
								<div class="ph-share-inner">
									<h1 class="ph-share-title ph-share-appear">Corre la voz!</h1>
									<div class="ph-share-subtitle ph-share-appear">Forma parte del movimiento Lorca Infinito</div>

									<div class="social-buttons ph-share-appear">
										<ul>
											<li><a href="#0" class="magnetic-item" title="Share on Facebook"><i class="fab fa-facebook-f"></i></a></li>
											<li><a href="#0" class="magnetic-item" title="Share on Twitter"><i class="fab fa-twitter"></i></a></li>
											<li><a href="#0" class="magnetic-item" title="Share on Pinterest"><i class="fab fa-pinterest"></i></a></li>
										</ul>
									</div> <!-- /.social-buttons -->

								</div> <!-- /.ph-share-inner -->

								<div class="ph-share-ghost ph-share-appear">Lorca</div>
							</div> <!-- /.ph-share-content -->
						</div>
						<!-- End page header share -->
						
					</div>
					<!-- End page header -->


					<!-- *************************************
					*********** Begin page content *********** 
					************************************** -->
					<div id="page-content">


						<!-- =======================
						///// Begin tt-section /////
						============================ 
						* You can use padding classes if needed. For example "padding-top-xlg-150", "padding-bottom-xlg-150", "no-padding-top", "no-padding-bottom", etc. Note that each situation may be different and each section may need different classes according to your needs. More info about helper classes can be found in the file "helper.css".
						-->
						<div class="tt-section">
							<div class="tt-section-inner tt-wrap">
						
								<div class="tt-row">
									<!-- Content column -->
									<div class="tt-col-lg-8">
						
										<!-- Begin blog post -->
										<article class="tt-blog-post lightgallery">
						
											<!-- Begin blog post content -->
											<div class="tt-blog-post-content">
						
												<h3><?= $titulo ?></h3>
						
												<?= $contenido ?>
						
												<!-- Begin post image -->
												<figure class="tt-blog-post-image">
													<a href="<?= $imagen ?>" class="tt-bpi-link lg-trigger" data-exthumbnail="<?= $imagen ?>" data-cursor="Visualizar">
														<img class="tt-lazy" src="assets/img/low-qlt-thumb.jpg" data-src="<?= $imagen ?>" alt="image">
													</a>
													<figcaption class="tt-bpi-caption">
														Ilustración  By Lorca Infinito
													</figcaption>
												</figure>
												<!-- End post image -->
						
											</div>
											<!-- End blog post content -->
						
											<!-- Begin blog post tags -->
											<div class="tt-blog-post-tags">
												<ul>
													<li><span>Tags:</span></li>
													<li><a href="blog-archive.html">#literatura</a></li> 
													<li><a href="blog-archive.html">#arte</a></li>
													<li><a href="blog-archive.html">#cultura</a></li>
												</ul>
											</div>
											<!-- End blog post tags -->
						
											<!-- Begin blog post share -->
											<div class="tt-blog-post-share">
												<div class="tt-bps-text">Share:</div>
												<div class="social-buttons">
													<ul>
														<li><a href="#0" class="magnetic-item" rel="noopener" title="Share on Facebook"><i class="fab fa-facebook-f"></i></a></li>
														<li><a href="#0" class="magnetic-item" rel="noopener" title="Share on Twitter"><i class="fab fa-twitter"></i></a></li>
														<li><a href="#0" class="magnetic-item" rel="noopener" title="Share on Pinterest"><i class="fab fa-pinterest"></i></a></li>
													</ul>
												</div>
											</div>
											<!-- End blog post share -->
						
										</article>
										<!-- End blog post -->
										<hr>
						
									</div> <!-- /.col (Content column) -->
						
									
								<div class="tt-col-lg-4">
									<h3>Prensa</h3>
									<hr>


									<!-- Begin sidebar widget -->
									<div class="sidebar-widget sidebar-tags">
										<h3 class="sidebar-heading">Tags</h3>
										<div class="sidebar-tags-list">
											<ul>
												<li><a href="#">#FedericoGarcíaLorca</a></li>
												<li><a href="#">#Lorca</a></li>
												<li><a href="#">#PoesíaLorca</a></li>
												<li><a href="#">#TeatroLorca</a></li>
												<li><a href="#">#GeneraciónDel27</a></li>
												<li><a href="#">#BodasDeSangre</a></li>
												<li><a href="#">#LaCasaDeBernardaAlba</a></li>
												<li><a href="#">#RomanceroGitano</a></li>
												<li><a href="#">#LorcaVive</a></li>
												<li><a href="#">#ArteYLiteratura</a></li>
												<li><a href="#">#LorcaEnGranada</a></li>

											</ul>
										</div> <!-- /.sidebar-tags-list -->
									</div>
									<!-- End sidebar widget -->

									<!-- Begin sidebar widget -->
									<div class="sidebar-widget sidebar-meta">
										<h3 class="sidebar-heading">Menu</h3>
										<ul class="list-unstyled">
											<li><a href="index.html">Inicio</a></li>
											<li><a href="nosotros.html">Nosotros</a></li>
											<li><a href="galeria.html">Galeria</a></li>
											<li><a href="contacto.html" class="tt-link">Contacto</a></li>
										</ul>
									</div>
									<!-- End sidebar widget -->

								</div>
								<!-- End sidebar (classic) -->
						
								</div> <!-- /.row -->
						
							</div> <!-- /.tt-section-inner -->
						</div>
						
						
						<!-- End tt-section -->


						<!-- =======================
						///// Begin tt-section /////
						============================ 
						* You can use padding classes if needed. For example "padding-top-xlg-150", "padding-bottom-xlg-150", "no-padding-top", "no-padding-bottom", etc. Note that each situation may be different and each section may need different classes according to your needs. More info about helper classes can be found in the file "helper.css".
						-->
						<div class="tt-section padding-bottom-xlg-150">
							<div class="tt-section-inner tt-wrap">
		
								<!-- Begin page nav 
										==================== 
										* Use class "tt-pn-stroke" to enable title stroke style.
										* Use class "tt-pn-scroll" to enable hover title scroll. Note: If "tt-pn-hover-title" text is wider than "tt-pn-link" then it scrolls by default. The longer the text, the faster it scrolls.
										-->
								<div class="tt-page-nav tt-pn-scroll">
									<a href="galeria.html" class="tt-pn-link anim-fadeinup">
										<div class="tt-pn-title">Galeria</div>
										<div class="tt-pn-hover-title">Galeria</div>
									</a> <!-- /.tt-pn-link -->
		
									<div class="tt-pn-subtitle anim-fadeinup">Vista nuestras mas recientes obras</div>
		
									<!-- Use if destination page contains page header image -->
									<div class="tt-pn-image">
										<img src="/assets/img/page-header/ph-1.png" alt="image">
									</div>
								</div>
								<!-- End page nav -->
		
							</div> <!-- /.tt-section-inner -->
						</div>
						<!-- End tt-section -->


					</div>
					<!-- End page content -->


					<!-- ======================
					///// Begin tt-footer /////
					=========================== -->
					<div id="footer"></div>
					<!-- End tt-footer -->


				</div>
				<!-- End content wrap -->

			</div>
			<!-- End scroll container -->


		</main>
		<!-- End body inner -->


        

		<!-- ====================
		///// Scripts below /////
		===================== -->

		<!-- Core JS -->
		<script src="assets/vendor/jquery/jquery.min.js"></script> <!-- jquery JS (https://jquery.com) -->
		<script src="assets/vendor/dompuryfi/dompuryfi.js"></script>

		<!-- Libs and Plugins JS -->
		<script src="assets/vendor/gsap/gsap.min.js"></script> <!-- GSAP JS (https://greensock.com/gsap/) -->
		<script src="assets/vendor/gsap/ScrollToPlugin.min.js"></script> <!-- GSAP ScrollToPlugin JS (https://greensock.com/scrolltoplugin/) -->
		<script src="assets/vendor/gsap/ScrollTrigger.min.js"></script> <!-- GSAP ScrollTrigger JS (https://greensock.com/scrolltrigger/) -->

		<script src="assets/vendor/smooth-scrollbar.js"></script> <!-- Smooth Scrollbar JS (https://github.com/idiotWu/smooth-scrollbar/) -->
		<script src="assets/vendor/swiper/js/swiper-bundle.min.js"></script> <!-- Swiper JS (https://swiperjs.com/) -->
		<script src="assets/vendor/isotope/imagesloaded.pkgd.min.js"></script> <!-- imagesloaded JS (more info: https://imagesloaded.desandro.com/) -->
		<script src="assets/vendor/isotope/isotope.pkgd.min.js"></script> <!-- Isotope JS (http://isotope.metafizzy.co) -->
		<script src="assets/vendor/isotope/packery-mode.pkgd.min.js"></script> <!-- Isotope Packery Mode JS (https://isotope.metafizzy.co/layout-modes/packery.html) -->
		<script src="assets/vendor/lightgallery/js/lightgallery-all.min.js"></script> <!-- lightGallery Plugins JS (http://sachinchoolur.github.io/lightGallery) -->
		<script src="assets/vendor/jquery.mousewheel.min.js"></script> <!-- A jQuery plugin that adds cross browser mouse wheel support (https://github.com/jquery/jquery-mousewheel) -->

		<!-- Theme master JS -->
		<script src="assets/js/menu.js"></script>
		<script src="assets/js/theme.js"></script>



	</body>

</html>