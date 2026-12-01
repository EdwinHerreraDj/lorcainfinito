<?php
$apiUrl = "http://127.0.0.1:8000/api/articulos/";
$response = file_get_contents($apiUrl);
$articulos = json_decode($response, true);

// Filtrar solo los publicados (si Laravel no lo hace)
$articulos = array_filter($articulos, fn($a) => $a['publicado']);
?>


<!DOCTYPE html>

<html lang="es">

<head>

	<!-- Title -->
	<title>Lorquiario | Lorca Infinito</title>

	<!-- Meta -->
	<meta charset="utf-8">
	<meta name="description"
		content="Descubre Lorca Infinito, una exposición única en el Palacio de los Olvidados en Granada. Ilustraciones digitales que reviven la vida y los poemas de Federico García Lorca, fusionando arte y poesía en un espacio inolvidable.">
	<meta name="author" content="lorcainfinito.es">

	<!-- Mobile Meta -->
	<meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">

	<!-- Favicon (http://www.favicon-generator.org/) -->
	<link rel="shortcut icon" href="favicon.ico" type="image/x-icon">
	<link rel="icon" href="favicon.ico" type="image/x-icon">

	<!-- Your Google Analytics code goes here! -->

	<!-- Google fonts (https://www.google.com/fonts) -->
	<link rel="preconnect" href="https://fonts.gstatic.com">
	<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap"
		rel="stylesheet"> <!-- Body font -->
	<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@200;300;400;500;600;700;900&display=swap"
		rel="stylesheet"> <!-- Secondary/Alter font -->

	<!-- Libs and Plugins CSS -->
	<link rel="stylesheet" href="assets/vendor/normalize/normalize.min.css">
	<!-- Normalize CSS (https://necolas.github.io/normalize.css/) -->
	<link rel="stylesheet" href="assets/vendor/fontawesome/css/fontawesome-all.min.css">
	<!-- Font Icons CSS (https://fontawesome.com) Free version! -->
	<link rel="stylesheet" href="assets/vendor/swiper/css/swiper-bundle.min.css">
	<!-- Swiper CSS (https://swiperjs.com/) -->
	<link rel="stylesheet" href="assets/vendor/lightgallery/css/lightgallery.min.css">
	<!-- lightGallery CSS (http://sachinchoolur.github.io/lightGallery) -->

	<!-- Template master CSS -->
	<link rel="stylesheet" href="assets/css/helper.css">
	<link rel="stylesheet" href="assets/css/theme.css">

</head>


<body id="body" class="tt-transition tt-boxed tt-smooth-scroll tt-magic-cursor">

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


			<div id="menu"></div>
			<!-- End header -->



			<div id="content-wrap">



				<div id="page-header" class="ph-cap-lg ph-center ph-image-cropped ph-image-cover-4 ph-content-parallax">
					<div class="page-header-inner tt-wrap">

						<!-- Begin page header image 
							============================= -->
						<!-- <div class="ph-image">
								<div class="ph-image-inner">
									<img src="assets/img/page-header/ph-2.jpg" alt="Image">
								</div>
							</div> -->
						<!-- End page header image -->

						<!-- Begin page header caption
							=============================== 
							Use class "max-width-*" to set caption max width if needed. For example "max-width-1000". More info about helper classes can be found in the file "helper.css".
							-->
						<div class="ph-caption ph-caption-bg">
							<h1 class="ph-caption-title ph-appear">Lorquiario</h1>
							<div class="ph-caption-title-ghost ph-appear">Lorquiario</div>
							<div class="ph-caption-subtitle ph-appear">Articulos &amp; Prensa</div>
						</div>
						<!-- End page header caption -->

					</div> <!-- /.page-header-inner -->


					<a href="#page-content" class="scroll-down-circle" data-offset="30">
						<div class="sdc-inner ph-appear">
							<div class="sdc-icon"><i class="fas fa-chevron-down"></i></div>
							<svg viewBox="0 0 500 500">
								<defs>
									<path
										d="M50,250c0-110.5,89.5-200,200-200s200,89.5,200,200s-89.5,200-200,200S50,360.5,50,250"
										id="textcircle"></path>
								</defs>
								<text dy="30">
									<textPath xlink:href="#textcircle">Lorca Lorca - Lorca Lorca</textPath>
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

				</div>
				<!-- End page header -->



				<div id="page-content">



					<div class="tt-section">
						<div class="tt-section-inner tt-wrap">

							<!-- Use class "tt-lg-row-reverse" to align sidebar to the left -->
							<div class="tt-row">

								<!-- Content column -->
								<div class="tt-col-lg-8">

									<!-- Begin blog list
										===================== 
										* Use class "bli-image-cropped" to grop blog list item images (set fixed height).
										* Use class "bli-compact" to enable compact blog list style. Note: If "tt-sidebar" is used, then add more width to "tt-section-inner", for example "max-width-1600".
										-->
									<div id="blog-list" class="bli-image-cropped">

										<!-- Begin blog list item 
											========================== -->




										<?php foreach ($articulos as $articulo): ?>
											<?php
											$imagen = "http://127.0.0.1:8000/storage/" . $articulo['imagen_url'];
											$fecha = date('F j, Y', strtotime($articulo['created_at'])); // Ej: Enero 6, 2025
											$descripcion = mb_strimwidth(strip_tags($articulo['descripcion']), 0, 200, '...');
											$titulo = htmlspecialchars($articulo['titulo']);
											$alt = htmlspecialchars($articulo['alt']);
											?>

											<article class="blog-list-item">
												<!-- Imagen del artículo -->
												<a href="articulo.php?id=<?= $articulo['id'] ?>" class="bli-image-wrap" data-cursor="Leer<br>Artículo">
													<figure class="bli-image">
														<img src="assets/img/low-qlt-thumb.jpg"
															data-src="<?= $imagen ?>"
															class="tt-lazy anim-zoomin"
															alt="<?= $alt ?>">
													</figure>
												</a>

												<!-- Info del artículo -->
												<div class="bli-info">
													<div class="bli-categories">
														Arte y Literatura
													</div>
													<h2 class="bli-title">
														<a href="articulo.php?id=<?= $articulo['id'] ?>"><?= $titulo ?></a>
													</h2>
													<div class="bli-meta">
														<span class="published"><?= $fecha ?></span>
														<span class="posted-by">- por <a href="#" title="Autor no disponible">Lorca infinito</a></span>
													</div>
													<div class="bli-desc">
														<?= htmlspecialchars($descripcion) ?>
													</div>
													<div class="bli-read-more tt-btn tt-btn-link">
														<a href="articulo.php?id=<?= $articulo['id'] ?>" data-hover="Leer Más">Leer Más</a>
													</div>
												</div>
											</article>
										<?php endforeach; ?>


									</div>
									<!-- End blog list -->

								</div> <!-- /.tt-col (Content column) -->

								<!-- Sidebar column -->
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

							</div> <!-- /.tt-col (Sidebar column) -->

						</div> <!-- /.tt-row -->



					</div>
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
								<img src="assets/img/page-header/ph-1.png" alt="image">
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
	<script src="assets/vendor/gsap/ScrollToPlugin.min.js"></script>
	<!-- GSAP ScrollToPlugin JS (https://greensock.com/scrolltoplugin/) -->
	<script src="assets/vendor/gsap/ScrollTrigger.min.js"></script>
	<!-- GSAP ScrollTrigger JS (https://greensock.com/scrolltrigger/) -->

	<script src="assets/vendor/smooth-scrollbar.js"></script>
	<!-- Smooth Scrollbar JS (https://github.com/idiotWu/smooth-scrollbar/) -->
	<script src="assets/vendor/swiper/js/swiper-bundle.min.js"></script> <!-- Swiper JS (https://swiperjs.com/) -->
	<script src="assets/vendor/isotope/imagesloaded.pkgd.min.js"></script>
	<!-- imagesloaded JS (more info: https://imagesloaded.desandro.com/) -->
	<script src="assets/vendor/isotope/isotope.pkgd.min.js"></script> <!-- Isotope JS (http://isotope.metafizzy.co) -->
	<script src="assets/vendor/isotope/packery-mode.pkgd.min.js"></script>
	<!-- Isotope Packery Mode JS (https://isotope.metafizzy.co/layout-modes/packery.html) -->
	<script src="assets/vendor/lightgallery/js/lightgallery-all.min.js"></script>
	<!-- lightGallery Plugins JS (http://sachinchoolur.github.io/lightGallery) -->
	<script src="assets/vendor/jquery.mousewheel.min.js"></script>
	<!-- A jQuery plugin that adds cross browser mouse wheel support (https://github.com/jquery/jquery-mousewheel) -->

	<!-- Theme master JS -->
	<script src="assets/js/menu.js"></script>
	<script src="assets/js/theme.js"></script>



</body>

</html>