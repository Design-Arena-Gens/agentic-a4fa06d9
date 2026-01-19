'use client';

import { useState } from 'react';

export default function Home() {
  const [word, setWord] = useState('');
  const [result, setResult] = useState(null);

  const questions = [
    {
      id: 'name',
      question: '名称',
      type: 'text',
      label: '这是什么？'
    },
    {
      id: 'is',
      question: '是',
      type: 'yes-no',
      label: '这是真的吗？'
    },
    {
      id: 'not',
      question: '不是',
      type: 'yes-no',
      label: '这不是真的吗？'
    },
    {
      id: 'why',
      question: 'Why',
      type: 'text',
      label: '为什么？'
    }
  ];

  const [answers, setAnswers] = useState({});

  const handleAnswer = (id, value) => {
    setAnswers(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = () => {
    setResult(answers);
  };

  const handleReset = () => {
    setAnswers({});
    setResult(null);
    setWord('');
  };

  return (
    <main style={{
      minHeight: '100vh',
      padding: '2rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '20px',
        padding: '3rem',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '2rem',
          textAlign: 'center',
          color: '#667eea',
          fontWeight: 'bold'
        }}>
          简化语言
        </h1>

        {!result ? (
          <div>
            {questions.map(q => (
              <div key={q.id} style={{ marginBottom: '2rem' }}>
                <label style={{
                  display: 'block',
                  fontSize: '1.25rem',
                  marginBottom: '0.75rem',
                  color: '#333',
                  fontWeight: '600'
                }}>
                  {q.question}
                  <span style={{ color: '#666', fontSize: '0.9rem', marginLeft: '0.5rem' }}>
                    ({q.label})
                  </span>
                </label>

                {q.type === 'text' ? (
                  <input
                    type="text"
                    value={answers[q.id] || ''}
                    onChange={(e) => handleAnswer(q.id, e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      fontSize: '1rem',
                      border: '2px solid #ddd',
                      borderRadius: '10px',
                      outline: 'none',
                      transition: 'border-color 0.3s'
                    }}
                    onFocus={(e) => e.target.style.borderColor = '#667eea'}
                    onBlur={(e) => e.target.style.borderColor = '#ddd'}
                  />
                ) : (
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <button
                      onClick={() => handleAnswer(q.id, '是')}
                      style={{
                        flex: 1,
                        padding: '0.75rem',
                        fontSize: '1rem',
                        border: '2px solid',
                        borderColor: answers[q.id] === '是' ? '#667eea' : '#ddd',
                        background: answers[q.id] === '是' ? '#667eea' : 'white',
                        color: answers[q.id] === '是' ? 'white' : '#333',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        transition: 'all 0.3s'
                    }}>
                      是
                    </button>
                    <button
                      onClick={() => handleAnswer(q.id, '不是')}
                      style={{
                        flex: 1,
                        padding: '0.75rem',
                        fontSize: '1rem',
                        border: '2px solid',
                        borderColor: answers[q.id] === '不是' ? '#764ba2' : '#ddd',
                        background: answers[q.id] === '不是' ? '#764ba2' : 'white',
                        color: answers[q.id] === '不是' ? 'white' : '#333',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        transition: 'all 0.3s'
                      }}>
                      不是
                    </button>
                  </div>
                )}
              </div>
            ))}

            <button
              onClick={handleSubmit}
              style={{
                width: '100%',
                padding: '1rem',
                fontSize: '1.25rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 'bold',
                marginTop: '1rem',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              提交
            </button>
          </div>
        ) : (
          <div>
            <h2 style={{
              fontSize: '1.75rem',
              marginBottom: '1.5rem',
              color: '#667eea',
              textAlign: 'center'
            }}>
              结果
            </h2>

            <div style={{
              background: '#f7f7f7',
              padding: '1.5rem',
              borderRadius: '10px',
              marginBottom: '1.5rem'
            }}>
              {questions.map(q => (
                <div key={q.id} style={{
                  marginBottom: '1rem',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid #ddd'
                }}>
                  <div style={{ fontWeight: '600', color: '#667eea', marginBottom: '0.25rem' }}>
                    {q.question}
                  </div>
                  <div style={{ fontSize: '1.1rem', color: '#333' }}>
                    {answers[q.id] || '未回答'}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleReset}
              style={{
                width: '100%',
                padding: '1rem',
                fontSize: '1.25rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
            >
              重新开始
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
