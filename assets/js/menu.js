const menu = document.getElementById('menu');
const footer = document.getElementById('footer');
const currentYear = new Date().getFullYear();

if (menu) {
    menu.innerHTML = DOMPurify.sanitize(`
        <header id="tt-header" class="tt-header-fixed">
				<div class="tt-header-inner">
					<!-- add/remove class "tt-wrap" to enable/disable element boxed layout (class "tt-boxed" is required in <body> tag!). Note: additionally you can use prepared helper class "max-width-*" to add custom width to "tt-wrap". Example: "max-width-1500" (class "tt-wrap" is still required!). More info about helper classes can be found in the file "helper.css". -->

					<div class="tt-header-col">

						<!-- Begin logo 
							================ -->
						<div class="tt-logo">
							<a href="index.html">
								<!-- Hint: You may need to change the img height to match your logo type. You can do this from the "theme.css" file (find: ".tt-logo img"). -->
								<img src="assets/img/logo-light.png" class="tt-logo-light magnetic-item" alt="Logo">
								<!-- logo light -->
								<img src="assets/img/logo-dark.png" class="tt-logo-dark magnetic-item" alt="Logo">
								<!-- logo dark -->
							</a>
						</div>
						<!-- End logo -->

					</div> <!-- /.tt-header-col -->

					<div class="tt-header-col">

						<!-- Begin overlay menu toggle button -->
						<div id="tt-ol-menu-toggle-btn-wrap">
							<div class="tt-ol-menu-toggle-btn-text">
								<span class="text-menu" data-hover="Open">Menu</span>
								<span class="text-close">Close</span>
							</div>
							<div class="tt-ol-menu-toggle-btn-holder">
								<a href="#" class="tt-ol-menu-toggle-btn magnetic-item"><span></span></a>
							</div>
						</div>
						<!-- End overlay menu toggle button -->

						<!-- Begin overlay menu 
							======================== 
							* Use class "tt-ol-menu-center" to align menu to center.
							* Use class "tt-ol-menu-count" to enable menu counter.
							-->
						<nav class="tt-overlay-menu tt-ol-menu-center tt-ol-menu-count">
							<div class="tt-ol-menu-holder">
								<div class="tt-ol-menu-inner tt-wrap">
									<div class="tt-ol-menu-content">

										<!-- Begin menu list -->
										<ul class="tt-ol-menu-list">

											<!-- <li><a href="">Single Link</a></li> -->

											<!-- Begin submenu (submenu master)
												==================================== -->
											<li class="tt-ol-submenu-wrap active">
												<div class="tt-ol-submenu-trigger">
													<a href="index.html">Inicio</a>
												</div> <!-- /.tt-ol-submenu -->
											</li>
											<!-- End submenu (sub-master) -->

											<!-- Begin submenu (submenu master)
												==================================== -->
											<li class="tt-ol-submenu-wrap">
												<div class="tt-ol-submenu-trigger">
													<a href="galeria.html">Galería</a>

													<!-- ACTIVAR PARA VER EL SUBMENU -->
													<!-- <div class="tt-ol-submenu-caret-wrap">
														<div class="tt-ol-submenu-caret magnetic-item"></div>
													</div> --> 
												</div> <!-- /.tt-ol-submenu-trigger -->
												<div class="tt-ol-submenu">
													<ul class="tt-ol-submenu-list">

														<!-- Begin submenu
															=================== -->
														<li class="tt-ol-submenu-wrap">
															<div class="tt-ol-submenu-trigger">
																<a href="#" class="tt-ol-submenu-link">Portfolio
																	List</a>
																<div class="tt-ol-submenu-caret-wrap">
																	<div class="tt-ol-submenu-caret magnetic-item">
																	</div>
																</div> <!-- /.tt-ol-submenu-caret-wrap -->
															</div> <!-- /.tt-ol-submenu-trigger -->
															<div class="tt-ol-submenu">
																<ul class="tt-ol-submenu-list">

																	<li><a href="portfolio-list-classic.html">List
																			Classic</a></li>
																	<li><a href="portfolio-list-overlay.html">List
																			Overlay</a></li>
																	<li><a href="portfolio-list-compact.html">List
																			Compact</a></li>

																</ul> <!-- /.tt-ol-submenu-list -->
															</div> <!-- /.tt-ol-submenu -->
														</li>
														<!-- End submenu -->

														<!-- Begin submenu
															=================== -->
														<li class="tt-ol-submenu-wrap">
															<div class="tt-ol-submenu-trigger">
																<a href="#" class="tt-ol-submenu-link">Portfolio
																	Grid</a>
																<div class="tt-ol-submenu-caret-wrap">
																	<div class="tt-ol-submenu-caret magnetic-item">
																	</div>
																</div> <!-- /.tt-ol-submenu-caret-wrap -->
															</div> <!-- /.tt-ol-submenu-trigger -->
															<div class="tt-ol-submenu">
																<ul class="tt-ol-submenu-list">

																	<li><a href="portfolio-grid-creative-1.html">Grid
																			Creative v.1</a></li>
																	<li><a href="portfolio-grid-creative-2.html">Grid
																			Creative v.2</a></li>
																	<li><a href="portfolio-grid-modern.html">Grid
																			Modern</a></li>
																	<li><a href="portfolio-grid-classic.html">Grid
																			Classic</a></li>
																	<li><a href="portfolio-grid-portrait-mode.html">Portrait
																			Mode</a></li>
																	<li><a href="portfolio-one-column.html">One
																			Column</a></li>

																</ul> <!-- /.tt-ol-submenu-list -->
															</div> <!-- /.tt-ol-submenu -->
														</li>
														<!-- End submenu -->

														<!-- Begin submenu
															=================== -->
														<li class="tt-ol-submenu-wrap">
															<div class="tt-ol-submenu-trigger">
																<a href="#" class="tt-ol-submenu-link">Slider &amp;
																	Carousel</a>
																<div class="tt-ol-submenu-caret-wrap">
																	<div class="tt-ol-submenu-caret magnetic-item">
																	</div>
																</div> <!-- /.tt-ol-submenu-caret-wrap -->
															</div> <!-- /.tt-ol-submenu-trigger -->
															<div class="tt-ol-submenu">
																<ul class="tt-ol-submenu-list">

																	<li><a href="portfolio-fullscreen-slider.html">Fullscreen
																			Slider</a></li>
																	<li><a href="portfolio-carousel-overlay.html">Carousel
																			Overlay</a></li>
																	<li><a href="portfolio-carousel-center.html">Carousel
																			Center</a></li>
																	<li><a href="portfolio-hover-carousel.html">Hover
																			Carousel</a></li>

																</ul> <!-- /.tt-ol-submenu-list -->
															</div> <!-- /.tt-ol-submenu -->
														</li>
														<!-- End submenu -->

														<li><a href="portfolio-interactive.html">Interactive</a></li>
														<li><a href="portfolio-interactive-compact.html">Interactive
																Compact</a></li>
														<li><a href="elements-classic-menu.html">Classic Menu</a></li>
														<li><a href="elements-classic-filter.html">Classic Filter</a>
														</li>

													</ul> <!-- /.tt-ol-submenu-list -->
												</div> <!-- /.tt-ol-submenu -->
											</li>
											<!-- End submenu (sub-master) -->

											<!-- Begin submenu (submenu master)
												==================================== -->
											<li class="tt-ol-submenu-wrap">
												<div class="tt-ol-submenu-trigger">
													<a href="nosotros.html">Sobre nosotros</a>


													 <!-- <div class="tt-ol-submenu-caret-wrap">
														<div class="tt-ol-submenu-caret magnetic-item"></div>
													</div> --> <!-- /.tt-ol-submenu-caret-wrap -->


												</div> <!-- /.tt-ol-submenu-trigger -->
												<div class="tt-ol-submenu">
													<ul class="tt-ol-submenu-list">

														<li><a href="about-us.html">About Us</a></li>
														<li><a href="about-me.html">About Me</a></li>

													</ul> <!-- /.tt-ol-submenu-list -->
												</div> <!-- /.tt-ol-submenu -->
											</li>
											<!-- End submenu (sub-master) -->

											<!-- Begin submenu (submenu master)
												==================================== -->
											<li class="tt-ol-submenu-wrap">
												<div class="tt-ol-submenu-trigger">
													<a href="blog.html">Lorquiario</a>

													
													<!-- <div class="tt-ol-submenu-caret-wrap">
														<div class="tt-ol-submenu-caret magnetic-item"></div>
													</div> --> <!-- /.tt-ol-submenu-caret-wrap -->


												</div> <!-- /.tt-ol-submenu-trigger -->
												<div class="tt-ol-submenu">
													<ul class="tt-ol-submenu-list">

														<!-- Begin submenu
															=================== -->
														<li class="tt-ol-submenu-wrap">
															<div class="tt-ol-submenu-trigger">
																<a href="#" class="tt-ol-submenu-link">Blog List</a>
																<div class="tt-ol-submenu-caret-wrap">
																	<div class="tt-ol-submenu-caret magnetic-item">
																	</div>
																</div> <!-- /.tt-ol-submenu-caret-wrap -->
															</div> <!-- /.tt-ol-submenu-trigger -->
															<div class="tt-ol-submenu">
																<ul class="tt-ol-submenu-list">

																	<li><a href="blog-interactive.html">Interactive
																			List</a></li>
																	<li><a href="blog-list.html">Compact List</a></li>
																	<li><a href="blog-classic.html">Classic List</a>
																	</li>
																	<li><a href="blog-classic-sidebar.html">Classic
																			Sidebar</a></li>

																</ul> <!-- /.tt-ol-submenu-list -->
															</div> <!-- /.tt-ol-submenu -->
														</li>
														<!-- End submenu -->

														<!-- Begin submenu
															=================== -->
														<li class="tt-ol-submenu-wrap">
															<div class="tt-ol-submenu-trigger">
																<a href="#" class="tt-ol-submenu-link">Blog Post</a>
																<div class="tt-ol-submenu-caret-wrap">
																	<div class="tt-ol-submenu-caret magnetic-item">
																	</div>
																</div> <!-- /.tt-ol-submenu-caret-wrap -->
															</div> <!-- /.tt-ol-submenu-trigger -->
															<div class="tt-ol-submenu">
																<ul class="tt-ol-submenu-list">

																	<li><a href="blog-post.html">Single Post</a></li>
																	<li><a href="blog-post-classic-sidebar.html">Classic
																			Sidebar</a></li>

																</ul> <!-- /.tt-ol-submenu-list -->
															</div> <!-- /.tt-ol-submenu -->
														</li>
														<!-- End submenu -->

													</ul> <!-- /.tt-ol-submenu-list -->
												</div> <!-- /.tt-ol-submenu -->
											</li>
											<!-- End submenu (sub-master) -->
											<li><a href="contacto.html">Contacto</a></li>

										</ul>
										<!-- End menu list -->

									</div> <!-- /.tt-ol-menu-content -->
								</div> <!-- /.tt-ol-menu-inner -->
							</div> <!-- /.tt-ol-menu-holder -->

							<!-- Begin noise background -->
							<div class="bg-noise"></div>
							<!-- End noise background -->

						</nav>
						<!-- End overlay menu -->

					</div> <!-- /.header-col -->
				</div> <!-- /.header-inner -->
			</header>
    `);
}

if(footer){
    footer.innerHTML = DOMPurify.sanitize(`
       <footer id="tt-footer">
					<div class="tt-footer-inner">

						<!-- Begin footer column 
							========================= -->
						<div class="footer-col tt-align-center-left">
							<div class="footer-col-inner">

								<!-- You can use whatever button or link here -->
								<div class="tt-btn tt-btn-link">
									<a href="#" class="scroll-to-top" data-hover="Volver arriba">Volver arriba</a>
								</div>

							</div> <!-- /.footer-col-inner -->
						</div>
						<!-- Begin footer column -->

						<!-- Begin footer column 
							========================= -->
						<div class="footer-col tt-align-center order-m-last">
							<div class="footer-col-inner">

								<div class="tt-copyright">
									© Copyright ${currentYear} - <a href="https://themetorium.net" target="_blank" rel="noopener"
										class="tt-link">Alminares S.L</a>
								</div>

							</div> <!-- /.footer-col-inner -->
						</div>
						<!-- Begin footer column -->

						<!-- Begin footer column 
							========================= -->
						<div class="footer-col tt-align-center-right">
							<div class="footer-col-inner">

								<div class="footer-social">
									<div class="footer-social-text"><span>Siguenos</span><i class="fas fa-share-alt"></i>
									</div>
									<div class="social-buttons">
										<ul>
											<li><a href="https://www.facebook.com/themetorium" class="magnetic-item"
													target="_blank" rel="noopener">Fb.</a></li>
											<li><a href="https://twitter.com/Themetorium" class="magnetic-item"
													target="_blank" rel="noopener">Tw.</a></li>
											<li><a href="https://www.youtube.com/" class="magnetic-item" target="_blank"
													rel="noopener">Yt.</a></li>
											<li><a href="https://dribbble.com/Themetorium" class="magnetic-item"
													target="_blank" rel="noopener">Dr.</a></li>
											<li><a href="https://www.behance.net/Themetorium" class="magnetic-item"
													target="_blank" rel="noopener">Be.</a></li>
										</ul>
									</div> <!-- /.social-buttons -->
								</div> <!-- /.footer-social -->

							</div> <!-- /.footer-col-inner -->
						</div>
						<!-- Begin footer column -->

					</div> <!-- /.tt-section-inner -->
				</footer>
    `);
}