import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-zinc-900">
      {/* 导航栏 */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md dark:bg-zinc-900/80 border-b border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="Trae Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="text-xl font-bold text-zinc-900 dark:text-white">Trae</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
              产品
            </Link>
            <Link href="#" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
              解决方案
            </Link>
            <Link href="#" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
              定价
            </Link>
            <Link href="#" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
              文档
            </Link>
            <Link href="#" className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
              关于我们
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="#"
              className="px-4 py-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              登录
            </Link>
            <Link
              href="#"
              className="px-4 py-2 bg-zinc-900 text-white rounded-md hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 transition-colors"
            >
              开始免费试用
            </Link>
          </div>
        </div>
      </nav>

      {/* 英雄区域 */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-zinc-900 dark:text-white mb-6">
              AI 驱动的开发工具，
              <br />
              <span className="text-indigo-600 dark:text-indigo-400">提升开发效率</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-10">
              Trae 是一款强大的 AI 开发助手，帮助开发者更快地编写代码、解决问题，
              并提供智能的代码建议和错误修复。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="#"
                className="px-8 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
              >
                立即开始
              </Link>
              <Link
                href="#"
                className="px-8 py-3 border border-zinc-300 dark:border-zinc-700 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                观看演示
              </Link>
            </div>
          </div>
          <div className="mt-16 max-w-5xl mx-auto">
            <img
              src="/images/ide-interface.png"
              alt="Trae IDE 界面"
              className="w-full h-auto rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* 功能特点 */}
      <section className="py-20 bg-white dark:bg-zinc-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              强大的功能，简单的操作
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Trae 提供了一系列智能功能，帮助开发者提高效率，减少错误，
              让开发过程更加顺畅。
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-50 dark:bg-zinc-700 p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-md flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-indigo-600 dark:text-indigo-400"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
                智能代码补全
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                基于 AI 的代码补全功能，根据上下文智能预测并生成代码，
                减少手动输入，提高编码速度。
              </p>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-700 p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-md flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-indigo-600 dark:text-indigo-400"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4l3 3" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
                实时错误检测
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                实时检测代码中的错误和潜在问题，提供智能修复建议，
                帮助开发者快速解决问题。
              </p>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-700 p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-md flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-indigo-600 dark:text-indigo-400"
                >
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
                智能重构建议
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                分析代码结构，提供智能重构建议，
                帮助开发者优化代码质量和可维护性。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 客户案例 */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              受到全球开发者的信赖
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              来自世界各地的开发者都在使用 Trae 提高开发效率，
              以下是他们的真实反馈。
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-zinc-800 p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="/images/developer1.png"
                  alt="客户头像"
                  width={60}
                  height={60}
                  className="rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">
                    张三
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    前端开发者
                  </p>
                </div>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400">
                "Trae 真的改变了我的开发方式，智能代码补全功能让我编码速度提高了至少 50%，
                而且错误检测功能帮助我避免了很多潜在问题。"
              </p>
            </div>
            <div className="bg-white dark:bg-zinc-800 p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="/images/developer2.png"
                  alt="客户头像"
                  width={60}
                  height={60}
                  className="rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">
                    李四
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    全栈开发者
                  </p>
                </div>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400">
                "作为一名全栈开发者，我需要处理各种不同的技术栈，
                Trae 的智能重构建议帮助我保持代码质量，提高了项目的可维护性。"
              </p>
            </div>
            <div className="bg-white dark:bg-zinc-800 p-8 rounded-lg shadow-md">
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="/images/developer3.png"
                  alt="客户头像"
                  width={60}
                  height={60}
                  className="rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-zinc-900 dark:text-white">
                    王五
                  </h4>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    后端开发者
                  </p>
                </div>
              </div>
              <p className="text-zinc-600 dark:text-zinc-400">
                "Trae 的错误检测功能非常强大，能够快速识别并修复代码中的问题，
                让我能够更专注于业务逻辑的实现，而不是花时间调试错误。"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 定价 */}
      <section className="py-20 bg-white dark:bg-zinc-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              灵活的定价方案
            </h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              选择最适合您需求的定价方案，无论是个人开发者还是企业团队，
              都能找到合适的选项。
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-zinc-50 dark:bg-zinc-700 p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
                免费版
              </h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-zinc-900 dark:text-white">
                  ¥0
                </span>
                <span className="text-zinc-600 dark:text-zinc-400">/月</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-green-500"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    基础代码补全
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-green-500"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    有限的错误检测
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-green-500"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    最多 3 个项目
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-red-500"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    无优先级支持
                  </span>
                </li>
              </ul>
              <Link
                href="#"
                className="block w-full py-3 text-center bg-zinc-900 text-white rounded-md hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 transition-colors"
              >
                开始免费使用
              </Link>
            </div>
            <div className="bg-indigo-600 text-white p-8 rounded-lg shadow-xl relative">
              <div className="absolute top-0 right-0 bg-white text-indigo-600 px-4 py-1 rounded-bl-lg font-semibold">
                最受欢迎
              </div>
              <h3 className="text-xl font-semibold mb-4">
                专业版
              </h3>
              <div className="mb-6">
                <span className="text-3xl font-bold">
                  ¥99
                </span>
                <span>/月</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    高级代码补全
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    完整的错误检测
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    无限项目
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>
                    优先邮件支持
                  </span>
                </li>
              </ul>
              <Link
                href="#"
                className="block w-full py-3 text-center bg-white text-indigo-600 rounded-md hover:bg-zinc-100 transition-colors"
              >
                选择专业版
              </Link>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-700 p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-4">
                企业版
              </h3>
              <div className="mb-6">
                <span className="text-3xl font-bold text-zinc-900 dark:text-white">
                  自定义
                </span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-green-500"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    专业版所有功能
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-green-500"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    团队协作功能
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-green-500"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    企业级安全
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-green-500"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-zinc-600 dark:text-zinc-400">
                    24/7 技术支持
                  </span>
                </li>
              </ul>
              <Link
                href="#"
                className="block w-full py-3 text-center bg-zinc-900 text-white rounded-md hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 transition-colors"
              >
                联系销售
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 行动号召 */}
      <section className="py-20 bg-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            准备好提升您的开发效率了吗？
          </h2>
          <p className="text-lg mb-10 max-w-2xl mx-auto">
            立即开始使用 Trae，体验 AI 驱动的开发工具带来的高效与便捷。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#"
              className="px-8 py-3 bg-white text-indigo-600 rounded-md hover:bg-zinc-100 transition-colors"
            >
              立即开始
            </Link>
            <Link
              href="#"
              className="px-8 py-3 border border-white rounded-md hover:bg-white hover:text-indigo-600 transition-colors"
            >
              了解更多
            </Link>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="py-12 bg-zinc-900 text-zinc-400">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <img
                  src="/images/logo.png"
                  alt="Trae Logo"
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <span className="text-xl font-bold text-white">Trae</span>
              </div>
              <p className="mb-6">
                AI 驱动的开发工具，帮助开发者提高效率，减少错误。
              </p>
              <div className="flex gap-4">
                <Link href="#" className="hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </Link>
                <Link href="#" className="hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                  </svg>
                </Link>
                <Link href="#" className="hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </Link>
                <Link href="#" className="hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                  </svg>
                </Link>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">产品</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white transition-colors">功能</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">定价</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">集成</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">更新日志</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">资源</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white transition-colors">文档</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">教程</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">博客</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">支持</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">公司</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-white transition-colors">关于我们</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">联系我们</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">加入我们</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">隐私政策</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-800 mt-12 pt-8 text-center">
            <p>© 2026 Trae. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
