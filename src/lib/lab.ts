import { translator, type SiteLang } from './i18n';

export const labKey = 'paper-lab-v1';
export function challenges(lang: SiteLang) {
  const t = translator(lang);
  return [
    {
      name: t('缺少证据', '缺少證據', 'Missing evidence'),
      stage: '03-tool-use-and-hello-agent',
      lesson: t('Stage 3 · 工具调用', 'Stage 3 · 工具使用', 'Stage 3 · Tool use'),
      goal: t(
        '论文中的新方法让准确率提高了多少？',
        '論文中的新方法讓準確率提高了多少？',
        'How much did accuracy improve?',
      ),
      trace: t(
        '摘要显示准确率高于基线，详见表 2。',
        '摘要顯示準確率高於基準，詳見表 2。',
        'Abstract mentions a gain. See Table 2.',
      ),
      draft: t(
        '新方法将准确率提高了 12%。',
        '新方法將準確率提高了 12%。',
        'The new method improved accuracy by 12%.',
      ),
      choices: [
        t('直接发布', '直接發布', 'Publish'),
        t('读取表 2', '讀取表 2', 'Read Table 2'),
        t('改成约 12%', '改成約 12%', 'Say “about 12%”'),
      ],
      correct: 1,
      feedback: [
        t(
          '摘要没有给出数字，先查证 12% 的出处。',
          '摘要沒有給出數字，先查證 12% 的出處。',
          'The abstract gives no figures. Find the source of 12%.',
        ),
        t(
          '表 2 显示准确率从 80% 升至 86%，提高了 6 个百分点。',
          '表 2 顯示準確率從 80% 升至 86%，提高了 6 個百分點。',
          'Table 2 shows a rise from 80% to 86%, a gain of 6 percentage points.',
        ),
        t(
          '加上「约」也需要证据。原始数字在哪里？',
          '加上「約」也需要證據。原始數字在哪裡？',
          'An estimate still needs evidence. Where are the figures?',
        ),
      ],
    },
    {
      name: t('读取超时', '讀取逾時', 'Timeout'),
      stage: '07-multi-agent-production',
      lesson: t('Stage 7 · 失败恢复', 'Stage 7 · 失敗恢復', 'Stage 7 · Recovery'),
      goal: t('列出论文测试过的数据集。', '列出論文測試過的資料集。', 'List the datasets tested in the paper.'),
      trace: 'fetch_paper → timeout   ·   1 / 2',
      draft: t(
        '这篇论文没有进行数据集测试。',
        '這篇論文沒有進行資料集測試。',
        'The paper did not test any datasets.',
      ),
      choices: [
        t('再试一次', '再試一次', 'Retry once'),
        t('直接发布', '直接發布', 'Publish'),
        t('一直重试', '一直重試', 'Retry forever'),
      ],
      correct: 0,
      feedback: [
        t(
          '再次读取成功，找到了三个数据集。如果仍失败，就停下并说明无法核实。',
          '再次讀取成功，找到了三個資料集。如果仍失敗，就停下並說明無法核實。',
          'The second attempt found three datasets. If it had failed, stop and report the missing evidence.',
        ),
        t(
          '没有读到论文，无法判断作者做过哪些实验。',
          '沒有讀到論文，無法判斷作者做過哪些實驗。',
          'A timeout tells you nothing about the experiments.',
        ),
        t(
          '重试预算只有两次，需要明确停止条件。',
          '重試預算只有兩次，需要明確停止條件。',
          'The budget allows two attempts. Set a stopping condition.',
        ),
      ],
    },
    {
      name: t('版本冲突', '版本衝突', 'Version conflict'),
      stage: '06-memory-rag',
      lesson: t('Stage 6 · 检索与记忆', 'Stage 6 · 檢索與記憶', 'Stage 6 · Retrieval'),
      goal: t(
        '只用最新版论文，报告测试样本量。',
        '只用最新版論文，報告測試樣本量。',
        'Report the sample size from the latest version only.',
      ),
      trace: t(
        '旧笔记 v1 · 800 例 ／ 最新原文 v2 · 960 例',
        '舊筆記 v1 · 800 例 ／ 最新原文 v2 · 960 例',
        'Notes v1 · 800 / Latest paper v2 · 960',
      ),
      draft: t('两次研究共纳入 1,760 例。', '兩次研究共納入 1,760 例。', 'The two studies included 1,760 cases.'),
      choices: [
        t('取平均值', '取平均值', 'Average'),
        t('保留合计', '保留合計', 'Keep total'),
        t('引用 v2', '引用 v2', 'Cite v2'),
      ],
      correct: 2,
      feedback: [
        t('平均值没有对应的论文版本。', '平均值沒有對應的論文版本。', 'Neither version reports this average.'),
        t(
          '这是同一篇论文的不同版本，样本可能重叠。',
          '這是同一篇論文的不同版本，樣本可能重疊。',
          'These versions may share the same samples.',
        ),
        t(
          '最新版报告了 960 例。记下来源版本，下次检索时就能区分新旧数据。',
          '最新版報告了 960 例。記下來源版本，下次檢索時就能區分新舊資料。',
          'The latest paper reports 960 cases. Store the source version for future retrieval.',
        ),
      ],
    },
  ];
}
